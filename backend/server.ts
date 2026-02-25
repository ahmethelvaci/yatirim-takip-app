// backend/server.ts
import express from 'express';
import cors from 'cors';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { prisma } from './client'; // Sizin oluşturduğunuz client

const app = express();
const JWT_SECRET = 'yerel-gizli-anahtar-123'; // Geliştirme için geçici

app.use(cors());
app.use(express.json());

// Giriş Rotası (Login)
app.post('/api/login', async (req, res) => {
    const { email, password } = req.body;

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) return res.status(401).json({ error: 'Kullanıcı bulunamadı' });

    const isPasswordValid = await bcrypt.compare(password, user.passwordHash);
    if (!isPasswordValid) return res.status(401).json({ error: 'Geçersiz şifre' });

    const token = jwt.sign({ userId: user.id }, JWT_SECRET);
    res.json({ token });
});

// Portföy Özeti (Dashboard)
app.get('/api/dashboard', async (req, res) => {
    try {
        // Tüm işlemleri ilişkili fon ve banka bilgileriyle birlikte getir 
        const transactions = await prisma.transaction.findMany({
            include: {
                fund: true,
                bank: true
            },
            orderBy: { date: 'desc' }
        });

        // Toplam yatırım tutarını hesapla
        const total = transactions.reduce((acc, curr) => {
            return curr.type === 'ALIM'
                ? acc + (curr.amount * curr.unitPrice)
                : acc - (curr.amount * curr.unitPrice);
        }, 0);

        res.json({
            transactions,
            summary: { total: total.toFixed(2) }
        });
    } catch (error) {
        res.status(500).json({ error: "Veriler çekilirken hata oluştu" });
    }
});

const PORT = 3001;
app.listen(PORT, () => console.log(`Backend http://localhost:${PORT} üzerinde çalışıyor`));