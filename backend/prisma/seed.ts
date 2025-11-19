import { PrismaClient, Role } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const hashedPassword = await bcrypt.hash('Admin@123', 12);

  const admin = await prisma.user.upsert({
    where: { email: 'admin@storereview.com' },
    update: {},
    create: {
      name: 'System Administrator User',
      email: 'admin@storereview.com',
      password: hashedPassword,
      address: '123 Admin Street, Tech City, TC 12345',
      role: Role.SYSTEM_ADMIN,
    },
  });

  console.log('✅ Admin user created:', admin.email);
}

main()
  .catch((e) => {
    console.error(e);
    //@ts-ignore
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
