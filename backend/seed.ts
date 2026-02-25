import { prisma } from "./client.ts";
import bcrypt from 'bcryptjs'; // Güvenlik için şifreleme


async function main() {
    const hashedPassword = await bcrypt.hash('123456', 10);

    const user = await prisma.user.upsert({
        where: { email: 'test@example.com' },
        update: {},
        create: {
            email: 'test@example.com',
            passwordHash: hashedPassword,
        },
    });

    console.log('İlk kullanıcı başarıyla oluşturuldu:', user.email);
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });