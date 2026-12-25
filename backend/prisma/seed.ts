import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash('123456', 10);

  const users = [
    {
      email: 'manager@hanbiro.local',
      fullName: 'Quản lý Minh',
      role: 'MANAGER',
    },
    {
      email: 'an@hanbiro.local',
      fullName: 'Nguyễn Văn An',
      role: 'EMPLOYEE',
    },
    {
      email: 'binh@hanbiro.local',
      fullName: 'Trần Thị Bình',
      role: 'EMPLOYEE',
    },
  ];

  for (const user of users) {
    await prisma.user.upsert({
      where: { email: user.email },
      update: {},
      create: {
        email: user.email,
        fullName: user.fullName,
        role: user.role,
        passwordHash,
      },
    });
  }

  console.log('Seeded 3 users successfully.');
}

main()
  .catch((error) => {
    console.error('Seed failed:', error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });