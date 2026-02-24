# Teknik Gereksinim Dokümanı (TRD): Yatırım Portföy Takip Uygulaması

## 1. Giriş

Bu doküman, kullanıcının farklı bankalar ve portföy şirketleri üzerinden gerçekleştirdiği yatırım fonu alım-satım işlemlerini manuel olarak kaydedebileceği, merkezi bir takip sisteminin teknik detaylarını tanımlar. Uygulama yerel (local) ortamda çalışacak şekilde tasarlanmıştır.

## 2. Fonksiyonel Gereksinimler (MVP)

* **İşlem Kaydı:** Kullanıcı; fon adı (serbest metin), banka adı, portföy yönetim şirketi, varlık sınıfı (altın, hisse vb.), tarih, miktar ve birim fiyat bilgilerini girebilmelidir.
* **Maliyet Hesaplama:** Alım-satım sırasında ödenen komisyon ve vergi kesintileri ana maliyete dahil edilerek kaydedilmelidir.
* **Portföy Dashboard:** Mevcut fon adetleri, toplam yatırılan tutar ve banka bazlı dağılım özetlenmelidir.
* **Etiketleme:** İşlemleri gruplandırmak için özel etiketler (labels) ve notlar eklenebilmelidir.
* **Veri Listeleme:** Geçmişe dönük tüm işlemler filtreleme seçenekleriyle görüntülenebilmelidir.

## 3. Teknik Mimari

* **Frontend:** React.js (CSR - Client Side Rendering).
* **Routing:** React Router.
* **Backend:** Node.js (REST API).
* **ORM:** Prisma ORM (Veritabanı soyutlama katmanı).
* **Çalışma Ortamı:** Localhost (Yerel makine).
* **Veritabanı:** SQLite (Yerel dosya tabanlı, kurulum gerektirmeyen ilişkisel yapı).

## 4. Veritabanı Şeması Önerisi (Entity Relationship)

Prisma modelleri için önerilen temel yapı:

* **User:** `id`, `email`, `password_hash`
* **Transaction (İşlem):** `id`, `type` (ALIM/SATIM), `amount`, `unit_price`, `commission`, `tax`, `date`, `note`, `userId`
* **Fund (Fon):** `id`, `name` (String), `portfolio_company`, `asset_class`
* **Bank:** `id`, `name`
* **Tag:** `id`, `name`

## 5. Güvenlik ve Kimlik Doğrulama

* **Authentication:** Klasik E-posta ve Şifre yönetimi.
* **Password Security:** Şifreler veritabanında **bcrypt** ile hash'lenmiş olarak saklanacaktır.
* **Session Management:** API istekleri **JWT (JSON Web Token)** üzerinden yetkilendirilecektir.
* **Local Privacy:** Veriler internete çıkmayacağı için yerel dosya güvenliği esastır.