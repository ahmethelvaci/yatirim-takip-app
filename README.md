# Yatırım Portföy Takip Uygulaması

Banka ve portföy yönetim şirketleri üzerinden yapılan yatırım fonu işlemlerini merkezi bir noktadan, güvenli ve yerel (local) olarak takip etmeyi sağlayan bir web uygulamasıdır.

## 🚀 Özellikler (MVP)

* **İşlem Kaydı:** Fon alım-satım, miktar, birim fiyat ve tarih yönetimi.
* **Maliyet Hesaplama:** Komisyon ve vergi kesintilerinin otomatik maliyete eklenmesi.
* **Portföy Dashboard:** Banka bazlı dağılım ve toplam yatırım tutarı özeti.
* **Etiketleme & Notlar:** İşlemleri özel etiketlerle gruplandırma.

## 🛠 Teknik Yığın

* **Frontend:** React Router v7 (SPA Mode)
* **Backend:** Node.js (Express)
* **Veritabanı:** SQLite (Prisma ORM ile)
* **Güvenlik:** JWT tabanlı kimlik doğrulama ve bcrypt şifreleme.

## 📦 Kurulum

### 1. Backend Hazırlığı

```bash
cd backend
npm install
npx prisma migrate dev --name init
npm run dev

```

### 2. Frontend Hazırlığı

```bash
cd frontend
npm install
npm run dev

```

## 🏗 Veritabanı Şeması

Uygulama; **User**, **Transaction**, **Fund**, **Bank** ve **Tag** modelleri üzerine kurgulanmıştır. Tüm veriler yerel `dev.db` dosyasında saklanır, internete çıkmaz.
