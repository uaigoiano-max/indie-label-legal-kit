#!/usr/bin/env python3
"""Validate Indie Label Legal Kit structure and frontmatter."""
from __future__ import annotations

import argparse
import json
import re
from pathlib import Path

try:
    import yaml  # type: ignore
except Exception:  # pragma: no cover
    yaml = None

ROOT = Path(__file__).resolve().parents[1]
SCHEMA = ROOT / "schema" / "contract_schema.json"
SKILL = ROOT / "indie-label-legal-kit/plugins/indie-label-legal-kit/skills/legal-kit"
REQUIRED = [
    ROOT / "README.md",
    ROOT / "README.en.md",
    ROOT / "CONTRIBUTING.md",
    ROOT / "SECURITY.md",
    ROOT / "CHANGELOG.md",
    ROOT / "indie-label-legal-kit/.claude-plugin/marketplace.json",
    ROOT / "indie-label-legal-kit/plugins/indie-label-legal-kit/.claude-plugin/plugin.json",
    SKILL / "SKILL.md",
    SKILL / "references/legal_library/sources_manifest.json",
    SCHEMA,
]
FRONTMATTER_DIRS = [SKILL / "templates", SKILL / "templates/en", SKILL / "clauses"]
FORBIDDEN = ["Goiânia/GO", "CPF 000", "CNPJ 00.000.000/0001-00"]
FRONTMATTER_RE = re.compile(r"^---\n(.*?)\n---\n", re.DOTALL)
LINK_RE = re.compile(r"\[[^\]]+\]\(([^)]+)\)")
VARIANT_SUFFIXES = ("_aggressive.md", "_balanced.md", "_friendly.md")
CITATION_CUE_RE = re.compile(
    r"(?:\bArt\.?\s*\d+|\bArtigo\b|\b§\s*\d+|\bSeção\b|\bSection\b|\bLei\s+\d|\bLaw\s+\d|17 U\.S\.C\.|CDPA|CPI|TRLPI|LGPD)",
    re.IGNORECASE,
)
CITATION_RE = re.compile(r"\[[^\]]+\]")
PENDING_RE = re.compile(r"\[pending[^\]]*\]", re.IGNORECASE)


def load_schema() -> dict:
    return json.loads(SCHEMA.read_text(encoding="utf-8"))


def parse_frontmatter(text: str) -> dict | None:
    m = FRONTMATTER_RE.match(text)
    if not m:
        return None
    raw = m.group(1)
    if yaml:
        data = yaml.safe_load(raw)
        return data if isinstance(data, dict) else None
    data: dict = {}
    current_list = None
    for line in raw.splitlines():
        if not line.strip():
            continue
        if line.lstrip().startswith("- ") and current_list:
            data[current_list].append(line.split("- ", 1)[1].strip().strip('"\''))
            continue
        if ":" in line:
            k, v = line.split(":", 1)
            k = k.strip()
            v = v.strip()
            if v == "":
                data[k] = []
                current_list = k
            elif v.startswith("[") and v.endswith("]"):
                items = [i.strip().strip('"\'') for i in v[1:-1].split(",") if i.strip()]
                data[k] = items
                current_list = k
            else:
                if v.lower() in {"true", "false"}:
                    data[k] = v.lower() == "true"
                else:
                    data[k] = v.strip('"\'')
                current_list = None
    return data


def validate_frontmatter(data: dict, schema: dict, path: Path, errors: list[str]) -> None:
    for key in schema.get("required", []):
        if key not in data:
            errors.append(f"{path}: missing required frontmatter '{key}'")
    props = schema.get("properties", {})
    for key, rule in props.items():
        if key not in data:
            continue
        val = data[key]
        if "enum" in rule and val not in rule["enum"]:
            errors.append(f"{path}: '{key}' must be one of {rule['enum']}")
        if rule.get("type") == "array" and not isinstance(val, list):
            errors.append(f"{path}: '{key}' must be array")
        if rule.get("type") == "boolean" and not isinstance(val, bool):
            errors.append(f"{path}: '{key}' must be boolean")
        if rule.get("type") == "string" and not isinstance(val, str):
            errors.append(f"{path}: '{key}' must be string")
        if "pattern" in rule and isinstance(val, str) and not re.match(rule["pattern"], val):
            errors.append(f"{path}: '{key}' does not match pattern {rule['pattern']}")
    if data.get("placeholders_only") is False:
        errors.append(f"{path}: placeholders_only must be true")
    if data.get("requires_professional_review") is False:
        errors.append(f"{path}: requires_professional_review must be true")

    pair = data.get("bilingual_pair")
    if isinstance(pair, str) and pair.strip():
        target = (SKILL / pair).resolve()
        if not target.exists():
            errors.append(f"{path}: bilingual_pair points to missing file '{pair}'")


def validate_markdown_links(errors: list[str]) -> None:
    for p in ROOT.rglob("*.md"):
        if ".git" in p.parts or "raw_sources" in p.parts:
            continue
        text = p.read_text(encoding="utf-8", errors="ignore")
        for m in LINK_RE.finditer(text):
            tgt = m.group(1).strip()
            if tgt.startswith(("http://", "https://", "mailto:", "#")):
                continue
            tgt = tgt.split("#")[0].replace("%20", " ").strip()
            if not tgt:
                continue
            cand = (p.parent / tgt).resolve()
            if not cand.exists():
                errors.append(f"{p}: broken link -> {m.group(1)}")


def validate_bilingual_pairs(errors: list[str]) -> None:
    pt_dir = SKILL / "templates"
    en_dir = SKILL / "templates/en"
    pt_files = [p for p in pt_dir.glob("*.md") if p.is_file()]
    en_files = [p for p in en_dir.glob("*.md") if p.is_file()]

    for p in pt_files:
        if p.name.endswith(VARIANT_SUFFIXES):
            continue
        expected = en_dir / p.name
        if not expected.exists():
            errors.append(f"{p}: missing EN mirror templates/en/{p.name}")
    for p in en_files:
        expected = pt_dir / p.name
        if not expected.exists():
            errors.append(f"{p}: missing PT mirror templates/{p.name}")


def iter_frontmatter_files():
    seen = set()
    for d in FRONTMATTER_DIRS:
        for md in sorted(d.rglob("*.md")):
            key = md.resolve()
            if key in seen:
                continue
            seen.add(key)
            yield md


def validate_citation_warnings(warnings: list[str]) -> None:
    for md in iter_frontmatter_files():
        text = md.read_text(encoding="utf-8", errors="ignore")
        in_fm = text.startswith("---\n")
        fm_done = not in_fm
        for i, line in enumerate(text.splitlines(), start=1):
            if in_fm and not fm_done:
                if i > 1 and line.strip() == "---":
                    fm_done = True
                continue
            if not CITATION_CUE_RE.search(line):
                continue
            if CITATION_RE.search(line) or PENDING_RE.search(line):
                continue
            if line.lstrip().startswith("#"):
                continue
            warnings.append(f"{md}:{i}: possible legal assertion without citation/[pending]")


def validate_version_consistency(errors: list[str]) -> None:
    plugin = json.loads((ROOT / "indie-label-legal-kit/plugins/indie-label-legal-kit/.claude-plugin/plugin.json").read_text(encoding="utf-8"))
    marketplace = json.loads((ROOT / "indie-label-legal-kit/.claude-plugin/marketplace.json").read_text(encoding="utf-8"))
    plugin_v = str(plugin.get("version", "")).strip()
    m_plugins = marketplace.get("plugins") or []
    market_v = str((m_plugins[0] or {}).get("version", "")).strip() if m_plugins else ""
    if not plugin_v:
        errors.append("plugin.json: missing version")
    if not market_v:
        errors.append("marketplace.json: missing plugin version")
    if plugin_v and market_v and plugin_v != market_v:
        errors.append(f"version mismatch: plugin.json={plugin_v} marketplace.json={market_v}")

    citation = (ROOT / "CITATION.cff").read_text(encoding="utf-8", errors="ignore") if (ROOT / "CITATION.cff").exists() else ""
    m = re.search(r"(?m)^version:\s*([0-9]+\.[0-9]+\.[0-9]+)\s*$", citation)
    citation_v = m.group(1) if m else ""
    if citation and not citation_v:
        errors.append("CITATION.cff: missing or invalid version")
    if plugin_v and citation_v and plugin_v != citation_v:
        errors.append(f"version mismatch: plugin.json={plugin_v} CITATION.cff={citation_v}")

    for readme in [ROOT / "README.md", ROOT / "README.en.md"]:
        text = readme.read_text(encoding="utf-8", errors="ignore")
        badge = re.search(r"version-([0-9]+\.[0-9]+\.[0-9]+)-", text)
        if not badge:
            errors.append(f"{readme}: missing version badge")
        elif plugin_v and badge.group(1) != plugin_v:
            errors.append(f"version mismatch: plugin.json={plugin_v} {readme.name}={badge.group(1)}")


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--strict", action="store_true", help="Fail on warnings")
    args = parser.parse_args()

    errors: list[str] = []
    warnings: list[str] = []
    for p in REQUIRED:
        if not p.exists():
            errors.append(f"missing required file: {p}")
    if errors:
        print("\n".join(errors))
        return 1

    schema = load_schema()
    for md in iter_frontmatter_files():
        text = md.read_text(encoding="utf-8")
        for bad in FORBIDDEN:
            if bad in text:
                errors.append(f"{md}: forbidden literal '{bad}'")
        fm = parse_frontmatter(text)
        if fm is None:
            errors.append(f"{md}: missing YAML frontmatter")
            continue
        validate_frontmatter(fm, schema, md, errors)

    validate_markdown_links(errors)
    validate_bilingual_pairs(errors)
    validate_citation_warnings(warnings)
    validate_version_consistency(errors)

    for jf in [
        ROOT / "indie-label-legal-kit/.claude-plugin/marketplace.json",
        ROOT / "indie-label-legal-kit/plugins/indie-label-legal-kit/.claude-plugin/plugin.json",
        SKILL / "references/legal_library/sources_manifest.json",
    ]:
        try:
            json.loads(jf.read_text(encoding="utf-8"))
        except Exception as e:
            errors.append(f"{jf}: invalid JSON ({e})")

    if warnings:
        print(f"WARNINGS ({len(warnings)})")
        for w in warnings[:80]:
            print(f"- {w}")
        if len(warnings) > 80:
            print(f"- ... {len(warnings)-80} more")

    if errors:
        print(f"VALIDATION FAILED ({len(errors)} issues)")
        for e in errors:
            print(f"- {e}")
        return 1
    if args.strict and warnings:
        print("VALIDATION FAILED (strict warnings)")
        return 1
    print("VALIDATION OK")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
