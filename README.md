# Taklifnoma Online 💌

Onlayn taklifnoma (nikoh, fotiha, tug'ilgan kun, sunnat, beshik to'yi, yubiley...) yaratish uchun Telegram Mini App.
Server kerak emas: **GitHub Pages** + **Firebase Realtime Database**.

## Sahifalar
- `index.html` — mijoz ilovasi (Telegram Mini App): tur → shablon → ma'lumotlar → ko'rish, ulashish, to'lov.
- `i.html?id=KOD` — mehmonlar ko'radigan taklifnoma. To'lanmagan bo'lsa "NAMUNA" yozuvi chiqadi, mehmon javobi o'chiq.
- `admin.html` — admin paneli: "To'lov kutilmoqda" ro'yxati, "✓ To'landi" tugmasi.

## Sozlash
- `js/config.js` — narx, karta raqami, admin Telegram username.
- `database.rules.json` — Firebase qoidalari (Mafiya qoidalari bilan birlashtirib konsolga qo'yiladi).
- Admin: Firebase Authentication'da Email/Password yoqiladi, foydalanuvchi qo'shiladi, so'ng `admins/<UID> = true`.

## Ma'lumotlar tuzilishi
- `invites/{id}` — taklifnoma (egasi, `d` — matn, rasmlar...). Hamma o'qiy oladi.
- `meta/{id}` — holat (`draft`/`paid`), `payReq` (mijoz "to'ladim" degan vaqt). `status`ni faqat admin o'zgartiradi.
- `rsvp/{id}` — mehmonlar javobi (faqat to'langan taklifnomaga).
- `users/{uid}/invites` — mijozning taklifnomalari ro'yxati.

## Lokal sinov
```
firebase emulators:start --only database,auth --project demo-taklif
python3 -m http.server 8080
# http://localhost:8080/index.html?emu=1
```
Musiqalar mualliflik huquqidan xoli klassik kuylar (Pachelbel, Betxoven, Brams va h.k.), brauzerda sintez qilinadi.
