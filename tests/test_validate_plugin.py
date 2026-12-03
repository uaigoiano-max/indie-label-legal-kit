import json
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "scripts"))
import validate_plugin as vp  # noqa: E402


class ValidatePluginTests(unittest.TestCase):
    def test_repo_validation_ok(self):
        result = subprocess.run([sys.executable, str(ROOT / "scripts/validate_plugin.py")], cwd=ROOT, capture_output=True, text=True)
        self.assertEqual(result.returncode, 0, msg=result.stdout + result.stderr)
        self.assertIn("VALIDATION OK", result.stdout)

    def test_parse_frontmatter(self):
        text = "---\ntitle: \"X\"\nversion: \"1.0\"\nplaceholders_only: true\n---\n\n# Body"
        data = vp.parse_frontmatter(text)
        self.assertIsInstance(data, dict)
        self.assertEqual(data["title"], "X")
        self.assertEqual(data["version"], "1.0")
        self.assertTrue(data["placeholders_only"])

    def test_frontmatter_missing_required(self):
        schema = vp.load_schema()
        errors = []
        vp.validate_frontmatter({"title": "x"}, schema, Path("dummy.md"), errors)
        self.assertTrue(any("missing required frontmatter" in e for e in errors))

    def test_bilingual_pair_missing_target(self):
        schema = vp.load_schema()
        errors = []
        data = {k: "x" for k in schema.get("required", [])}
        data.update({"version": "1.0.0", "date": "2026-01-01", "type": "template", "language": "pt-BR", "jurisdiction_base": "BR", "status": "canonical", "placeholders_only": True, "requires_professional_review": True, "bilingual_pair": "templates/en/does-not-exist.md"})
        vp.validate_frontmatter(data, schema, Path("dummy.md"), errors)
        self.assertTrue(any("bilingual_pair points to missing file" in e for e in errors))

    def test_markdown_link_check_detects_broken(self):
        with tempfile.TemporaryDirectory(dir=ROOT) as td:
            p = Path(td) / "test.md"
            p.write_text("[broken](./missing-file.md)", encoding="utf-8")
            errors = []
            old_root = vp.ROOT
            try:
                vp.ROOT = Path(td)
                vp.validate_markdown_links(errors)
            finally:
                vp.ROOT = old_root
            self.assertTrue(any("broken link" in e for e in errors))

    def test_version_consistency_detects_mismatch(self):
        with tempfile.TemporaryDirectory(dir=ROOT) as td:
            base = Path(td)
            (base / "indie-label-legal-kit/plugins/indie-label-legal-kit/.claude-plugin").mkdir(parents=True)
            (base / "indie-label-legal-kit/.claude-plugin").mkdir(parents=True)
            (base / "indie-label-legal-kit/plugins/indie-label-legal-kit/.claude-plugin/plugin.json").write_text(
                json.dumps({"version": "2.2.0"}), encoding="utf-8"
            )
            (base / "indie-label-legal-kit/.claude-plugin/marketplace.json").write_text(
                json.dumps({"plugins": [{"version": "2.1.0"}]}), encoding="utf-8"
            )
            (base / "CITATION.cff").write_text("version: 2.2.0\n", encoding="utf-8")
            (base / "README.md").write_text("![Version](https://img.shields.io/badge/version-2.2.0-111827)", encoding="utf-8")
            (base / "README.en.md").write_text("![Version](https://img.shields.io/badge/version-2.2.0-111827)", encoding="utf-8")
            errors = []
            old_root = vp.ROOT
            try:
                vp.ROOT = base
                vp.validate_version_consistency(errors)
            finally:
                vp.ROOT = old_root
            self.assertTrue(any("version mismatch" in e for e in errors))


if __name__ == "__main__":
    unittest.main()
