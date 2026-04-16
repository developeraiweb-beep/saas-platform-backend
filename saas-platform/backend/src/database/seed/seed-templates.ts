import templates from './templates.seed.json';
import { Website } from '../../websites/entities/website.entity';
import { AppDataSource } from '../data-source';

async function seedTemplates() {
  await AppDataSource.initialize();

  const repo = AppDataSource.getRepository(Website);

  const mappedTemplates = templates.map((t: any) => {
    const website = new Website();

    website.title = t.templateName;    // DB requires this
    website.category = t.category;
    website.templateName = t.templateName;
    website.price = t.price;
    website.description = t.description;
    website.isTemplate = true;
    website.isPublished = true;

    return website;
  });

  await repo.save(mappedTemplates);
  console.log('✅ Templates seeded successfully!');
  await AppDataSource.destroy();
}

seedTemplates().catch((err) => {
  console.error('❌ Seeding failed:', err);
  process.exit(1);
});