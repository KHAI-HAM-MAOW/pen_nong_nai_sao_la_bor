# ເປັນໜອງໄນເຊົາລະບໍ່??

ເວັບແອັບເກມຍິງກ້ອງມືຖືແນວ Counter Strike (15 ຕໍ່ 15) ໂທນສີດຳມ່ວງແບບ Street ພ້ອມເອຟເຟກຄວັນລອຍ ແລະ ຟ້ອນ `Tiktok-Regular.ttf`.

## ໄຟລ໌ໃນຊຸດນີ້
- `index.html` — ໜ້າຫຼັກ ແລະ ໂຄງສ້າງ HUD ຂອງເກມ
- `style.css` — ດີໄຊນ໌ໂທນດຳມ່ວງ Street, ຄວັນລອຍ, ປຸ່ມໃສຂອບຂາວ
- `game.js` — ລະບົບກ້ອງມືຖື AR, ຫ້ອງ 4 ໂຕ, ປືນປະຈຳທີມ, ສຽງປືນ, ເລືອດ ແລະ ຄູດາວ 30 ວິ
- `sw.js` — Service Worker ສຳລັບ Offline Cache (PWA)
- `manifest.json` — ຕັ້ງຄ່າ Fullscreen & Landscape ສຳລັບ iOS ແລະ Android
- `Tiktok-Regular.ttf` — ຟ້ອນພາສາລາວ/ອັງກິດທີ່ໃຊ້ໃນເກມ

## ວິທີນຳໄປ Run ໃນ GitHub Pages
1. ສ້າງ Repository ໃໝ່ໃນ GitHub (ເຊັ່ນ `pen-nong-nai-game`).
2. ອັບໂຫຼດໄຟລ໌ທັງໝົດໃນໂຟນເດີນີ້ຂຶ້ນໄປໄວ້ທີ່ Root ຂອງ Repository.
3. ເຂົ້າໄປທີ່ **Settings → Pages**.
4. ໃນຊ່ອງ **Branch**, ເລືອກ `main` (Folder: `/ (root)`) ແລ້ວກົດ **Save**.
5. ລໍຖ້າ 1–2 ນາທີ ຈະໄດ້ລິ້ງ HTTPS (ຈຳເປັນສຳລັບການເປີດກ້ອງມືຖື ແລະ `sw.js`).

## ການໃຊ້ງານໃນ SmartPhone (iOS & Android)
- **Android (Chrome):** ເປີດລິ້ງ → ກົດ **ເຕັມຈໍ** ຫຼື ເລືອກ **Add to Home screen / Install app** ເພື່ອບໍ່ໃຫ້ເຫັນຊ່ອງ URL.
- **iOS (Safari):** ເປີດລິ້ງ → ກົດປຸ່ມ **Share** → **Add to Home Screen** ເພື່ອຫຼິ້ນແບບເຕັມຈໍແນວນອນ.
- ໝຸນມືຖືເປັນ **ແນວນອນ (Landscape)** ກ່ອນກົດ **ເລີ່ມເກມ**.
- ກົດປຸ່ມ **ກ້ອງຈິງ** ແລ້ວກົດ Allow ເພື່ອໃຊ້ກ້ອງຫຼັງເປັນປືນ.
