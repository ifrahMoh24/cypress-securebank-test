# 🔒 Cypress SecureBank Test Automation

Bu proje, SecureBank demo uygulaması için Cypress kullanılarak geliştirilmiş kapsamlı bir test otomasyon çözümüdür. Modern web uygulamaları için end-to-end test senaryolarını içermektedir.

## 📋 Proje Hakkında

SecureBank Test Automation projesi, bir bankacılık uygulamasının kritik fonksiyonlarını test etmek için geliştirilmiştir. Proje, kullanıcı girişi, hesap yönetimi, para transferi gibi temel bankacılık işlemlerinin güvenilirliğini doğrulamaktadır.

### ✨ Özellikler

- ✅ Kullanıcı girişi ve kimlik doğrulama testleri
- ✅ Hesap bakiyesi kontrol testleri
- ✅ Para transfer işlemleri testleri
- ✅ Form validasyon testleri
- ✅ Responsive tasarım testleri
- ✅ Otomatik screenshot ve video kayıtları
- ✅ Detaylı test raporları

## 🚀 Kurulum

### Gereksinimler

- Node.js (v14 veya üzeri)
- npm veya yarn
- Git

### Adım Adım Kurulum

1. **Projeyi klonlayın:**
```bash
   git clone https://github.com/ifrahMoh24/cypress-securebank-test.git
   cd cypress-securebank-test
```

2. **Bağımlılıkları yükleyin:**
```bash
   npm install
```

3. **Cypress'i açın:**
```bash
   npx cypress open
```

## 🧪 Testleri Çalıştırma

### Interactive Mode (UI ile)
```bash
npx cypress open
```
Bu komut Cypress Test Runner'ı açar ve testleri interaktif olarak çalıştırmanıza olanak tanır.

### Headless Mode (Arka planda)
```bash
npx cypress run
```
Bu komut tüm testleri arka planda çalıştırır ve sonuçları terminal'de gösterir.

### Belirli Bir Test Dosyası
```bash
npx cypress run --spec "cypress/e2e/login.cy.js"
```

### Farklı Tarayıcılar
```bash
npx cypress run --browser chrome
npx cypress run --browser firefox
npx cypress run --browser edge
```

## 📁 Proje Yapısı
```
cypress-securebank-test/
│
├── cypress/
│   ├── e2e/                    # Test dosyaları
│   │   ├── login.cy.js         # Giriş testleri
│   │   ├── account.cy.js       # Hesap testleri
│   │   └── transfer.cy.js      # Transfer testleri
│   │
│   ├── fixtures/               # Test verileri (JSON)
│   ├── support/                # Yardımcı fonksiyonlar
│   │   ├── commands.js         # Custom komutlar
│   │   └── e2e.js             # Global konfigürasyon
│   │
│   ├── screenshots/            # Test başarısızlık ekran görüntüleri
│   └── videos/                 # Test videoları
│
├── cypress.config.js           # Cypress konfigürasyonu
├── package.json                # Proje bağımlılıkları
└── README.md                   # Bu dosya
```

## 🔧 Konfigürasyon

`cypress.config.js` dosyasında temel ayarlar:
```javascript
{
  e2e: {
    baseUrl: 'https://securebank-demo.com',
    viewportWidth: 1280,
    viewportHeight: 720,
    video: true,
    screenshotOnRunFailure: true
  }
}
```

## 📊 Test Senaryoları

### Login Tests (login.cy.js)
- Başarılı kullanıcı girişi
- Hatalı kullanıcı adı ile giriş
- Hatalı şifre ile giriş
- Boş form gönderimi

### Account Tests (account.cy.js)
- Hesap bakiyesi görüntüleme
- İşlem geçmişi kontrolü
- Hesap detayları doğrulama

### Transfer Tests (transfer.cy.js)
- Para transferi işlemi
- Yetersiz bakiye kontrolü
- Geçersiz tutar validasyonu

## 📈 Test Sonuçları

Testler çalıştırıldığında:
- Terminal'de detaylı sonuçlar görüntülenir
- `cypress/videos/` klasöründe video kayıtları oluşturulur
- Hata durumunda `cypress/screenshots/` klasöründe ekran görüntüleri kaydedilir

## 🛠️ Teknolojiler

- **Cypress** - Modern web test framework
- **JavaScript** - Programlama dili
- **Node.js** - Runtime environment
- **Mocha** - Test framework (Cypress ile entegre)
- **Chai** - Assertion library

## 👨‍💻 Geliştirici

**Ifrah Mohamed**
- GitHub: [@ifrahMoh24](https://github.com/ifrahMoh24)
- Proje: Cypress Test Automation
- Tarih:Ağustos  2025

## 📝 Lisans

Bu proje eğitim amaçlı geliştirilmiştir.



⭐ Bu projeyi beğendiyseniz yıldız vermeyi unutmayın!
