<div align="center">

# 📥 VideoDownloader (v1.2.0)

<div style="background: linear-gradient(90deg, #1E293B, #2563EB); padding: 20px; border-radius: 15px; margin: 20px 0; box-shadow: 0 10px 30px rgba(0,0,0,0.3);">
  <h2 style="color: white; margin: 0; text-align: center;">
    🎬 Кнопка скачивания в верхнем левом углу любого видеоплеера
  </h2>
  <h2 style="color: #E2E8F0; margin: 10px 0 0 0; text-align: center;">
    📦 Сохранение в MP4 с исходным качеством и звуком прямо через браузер
  </h2>
</div>

## 🎮 Как работает

| Ситуация | Поведение скрипта |
|----------|-------------------|
| **Обычные видео (`.mp4`, `.webm`, `.mov`)** | Скачивает воспроизводимый поток напрямую в текущем качестве |
| **HLS (`.m3u8` / `.ts` / fMP4)** | Определяет активный вариант качества, собирает сегменты и перепаковывает в `.mp4` без перекодирования |
| **DASH (`.mpd`) / MSE** | Подбирает поток под текущее разрешение плеера |
| **Встроенные и SPA-плееры** | Работает внутри `iframe`, Shadow DOM и в полноэкранном режиме |

**✨ Особенности скрипта:**
- 🫥 **Умное автоскрытие:** Кнопка плавно становится полностью прозрачной и некликабельной через `3.5` секунды, чтобы не мешать просмотру, и возвращается при тапе по видео.
- 🎯 **Точное качество:** Скачивает именно то разрешение, которое сейчас воспроизводится в плеере, без сжатия и потери звука.
- 🔄 **Ремуксинг в MP4:** HLS-потоки (`.ts`) автоматически перепаковываются в `.mp4` на лету через `mux.js` без потери качества.
- 📱 **Заточен под мобильные и ПК:** Удобно работает в Brave (Android / Desktop) и других браузерах.
- 🔄 **Автообновление:** Поддерживает автоматическую проверку обновлений в Tampermonkey.

## 🚀 Установка (всего за 2 клика)

<table>
<tr>
<td align="center" style="padding: 10px;">
  <a href="https://www.tampermonkey.net/">
    <img src="https://img.shields.io/badge/1.-Tampermonkey-red?style=for-the-badge&logo=tampermonkey&logoColor=white" height="45">
  </a>
</td>
<td align="center" style="padding: 10px;">
  <a href="https://raw.githubusercontent.com/Kowalski-coder/VideoDownloader/main/VideoDownloader.user.js">
    <img src="https://img.shields.io/badge/2.-Скрипт-green?style=for-the-badge&logo=github&logoColor=white" height="45">
  </a>
</td>
</tr>
</table>

## ✅ Совместимость
- Brave (Desktop & Android) + Tampermonkey
- Chrome / Chromium + Tampermonkey / Violentmonkey
- Firefox + Tampermonkey / Violentmonkey
- Edge / Opera + Tampermonkey / Violentmonkey

---
<p align="center">
⭐ <strong>Поставьте звезду</strong> — поддержите проект!
</p>

<div align="center">
<a href="https://github.com/Kowalski-coder/VideoDownloader">
  <img src="https://img.shields.io/github/stars/Kowalski-coder/VideoDownloader?style=social&logo=github">
</a>
</div>
