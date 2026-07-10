import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

const TAG_IMAGES: Array<{ category: string; value: string; s3Key: string }> = [
  { category: 'LOCATION', value: 'TOKYO', s3Key: 'tag-images/location-tokyo.jpg' },
  { category: 'LOCATION', value: 'OSAKA', s3Key: 'tag-images/location-osaka.jpg' },
  { category: 'LOCATION', value: 'FUKUOKA', s3Key: 'tag-images/location-fukuoka.jpg' },
  { category: 'LOCATION', value: 'NAGOYA', s3Key: 'tag-images/location-nagoya.jpg' },
  { category: 'TIME', value: 'MORNING', s3Key: 'tag-images/time-morning.jpg' },
  { category: 'TIME', value: 'NIGHT', s3Key: 'tag-images/time-night.jpg' },
  { category: 'EVENT_TYPE', value: 'SEMINAR', s3Key: 'tag-images/event-type-seminar.jpg' },
  { category: 'EVENT_TYPE', value: 'NETWORKING', s3Key: 'tag-images/event-type-networking.jpg' },
  { category: 'EVENT_TYPE', value: 'EXHIBITION', s3Key: 'tag-images/event-type-exhibition.webp' },
];

async function main() {
  const adminEmail = process.env.ADMIN_EMAIL;
  const adminPassword = process.env.ADMIN_PASSWORD;

  if (!adminEmail || !adminPassword) {
    throw new Error('ADMIN_EMAIL / ADMIN_PASSWORD must be set to seed the admin account');
  }

  const passwordHash = await bcrypt.hash(adminPassword, 10);

  await prisma.admin.upsert({
    where: { email: adminEmail },
    update: {},
    create: { email: adminEmail, passwordHash },
  });

  for (const image of TAG_IMAGES) {
    await prisma.tagImage.upsert({
      where: { category_value: { category: image.category, value: image.value } },
      update: { s3Key: image.s3Key },
      create: image,
    });
  }

  await prisma.tagImage.deleteMany({
    where: {
      NOT: TAG_IMAGES.map((image) => ({ category: image.category, value: image.value })),
    },
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
