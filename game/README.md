# Název hry

Autor: Chládek Kryštof 2.E

## 1. Herní logika

- Na začátku se uživateli zobrazí 12 hernách karet. Hráč nad hracím polem zmáčkne tlačítko "ZAČÍT". Poté se na náhodně vybrané kartě zobrazí terorista. Uživatel klikne na teroristu, který se po inputu uživatele přemístí.
- Tato herní smyčka se opakuje po dobu 60 sekund po kterých je vzhlášeno závěrečné skǒre pomocí window.alert
- Cílem hry je co nejvíckrát kliknout na obrázek teroristy.

- tlačítko **ZAČÍT** začne novou herní smyčku ve které se na ztačátku vynuluje skóre a čas.
- tlačítko **UKONČIT** ukončí herní smyčku a pomocí window.alet oznámí skǒre

## 2. Uživatelské rozhraní

- Desktop:
    - Navbar
    - Hero
    - Nastavení
    - Herní pole (lg:4 a xl:6 sloupců)
- Mobil:
    - Navbar
    - Hero
    - Nastavení
    - Herní pole (3 sloupce)

### Wireframe – desktop

![Wireframe desktop](wireframe-desktop.png)

### Wireframe – mobil

![Wireframe mobil](wireframe-mobil.png)

## 3. Assets

Obrázky jsou ve složce [img/](img/).

| Soubor | Co to je | Zdroj |
|---|---|---|
| `img/counter-strike-3840x2160-9192.png` | Hero | 4kwallpapers.com |
| `img/Csgo_dust2.0.jpg` | karta volného prostoru | VALVE (Counter-Strike: Global Offensive)  |
| `img/terorist.png` | karta teroristy | • www.shutterstock.com/image-photo/funny-gangster-isolated-on-white-184741133 |

## 4. Zdroje

- https://getbootstrap.com/docs/6.0
- https://www.w3schools.com
- ChatGPT(GPT-6) prompt "how to change src of img with javascript"