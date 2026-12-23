<div align="center">

# 🦇 BATMEOWW

*a birthday surprise, engineered far beyond what was necessary.*

`one website` · `one ESP32` · `zero chill`

</div>

---

a card felt too easy, so this birthday got a website, a voice note and its own hardware cake.

### 🎂 the night goes like this

1. **the cake:** music and an animated opening.
2. **the flowers:** botanical line art blooms.
3. **the desk:** a Gotham themed corner to explore.
4. **the keepsakes:** notes in order, a book of memories, a scrapbook and a wish jar.

### 🔌 the other cake

an **ESP32** draws an animated cake on a tiny ST7735 screen, with a button countdown and a buzzer melody. apparently a browser tab wasn't enough infrastructure.

### 🧰 made with

HTML · React · Vite · C++ · ESP32 · PlatformIO · GitHub Actions

<details>
<summary><b>🛠️ run it yourself</b></summary>

**website**
- open `index.html` in a browser. no build needed.
- messages and memories live in `scrapbook/src/data/siteData.js`.
- the voice note is `photos/hehe.mp3`.
- to publish: **Settings → Pages → Source → GitHub Actions**.

**hardware**
- open the repo in PlatformIO, then build and upload `esp32dev`.
- you need an ESP32 DevKit V1, an ST7735 128×160 display, a button and a buzzer.
- pins are in `src/main.cpp` and `platformio.ini`.

</details>

<details>
<summary><b>🗂️ what's where</b></summary>

| path | what's inside |
| :--- | :--- |
| `index.html` | the whole website |
| `scrapbook/` | app source and assets |
| `flower/` | botanical animations |
| `src/` `include/` | ESP32 firmware |
| `scripts/` | image and font converters |

</details>

### 🌱 what i learned

- keeping the words in `siteData.js` means editing memories without breaking layouts.
- one standalone file makes publishing painless.
- hardware is less forgiving than a browser.

---

<div align="center">

<img width="73" alt="" src="https://github.com/user-attachments/assets/e24441b2-cac6-4e1f-b45b-7c352a260142" />

![theme](https://img.shields.io/badge/theme-gotham%20%26%20espresso-5c3a21?style=for-the-badge&logo=batman&logoColor=e7d3b7&labelColor=09090b)
![duo](https://img.shields.io/badge/duo-batman%20%26%20catwoman-3b2a1a?style=for-the-badge&labelColor=09090b)

<img src="https://capsule-render.vercel.app/api?type=waving&amp;color=0:09090b,50:291e14,100:5c3a21&amp;height=100&amp;section=footer" width="100%" alt="" />

</div>
