import { prisma } from './db.js';

const TEMPLATES = [
  'nda','artist_agreement','music_publishing','beatmaker_agreement','featuring_agreement','sync_license','music_distribution_agreement','sample_clearance','merch_licensing','live_performance_agreement','work_for_hire_agreement','release_authorization','music_license','artwork_commission','band_partnership','producer_agreement','trademark_license','copyright_assignment'
];

export async function seedTemplates() {
  for (const key of TEMPLATES) {
    await prisma.template.upsert({
      where: { key },
      update: {},
      create: {
        key,
        name: key.replace(/_/g, ' '),
        version: 1,
        schemaJson: JSON.stringify({ key, fields: ['jurisdiction','term','partyA','partyB','subject','scope','comp','notes'] }),
      },
    });
  }
}
