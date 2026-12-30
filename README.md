# Visit Jimma

A travel website for Jimma City and the Jimma Zone in southwestern Ethiopia. It covers places to visit, coffee, culture, a photo gallery, satellite maps and practical travel information.

## Start the project

You need [Node.js](https://nodejs.org/) (version 22.12 or newer, or 20.19 or newer on version 20) and [Git](https://git-scm.com/).

1. Download the project:

   ```bash
   git clone https://github.com/sagne-dev/Visit-Jimma.git
   ```

2. Go into its folder:

   ```bash
   cd Visit-Jimma
   ```

3. Install what it needs (only the first time, or after `package.json` changes):

   ```bash
   npm install
   ```

4. Start it:

   ```bash
   npm run dev
   ```

5. Open http://localhost:5173 in your browser. The page updates by itself when you save a file.

To stop the site, press `Ctrl + C` in the terminal.

No accounts, API keys or `.env` file are needed. The maps need an internet connection.

### If something goes wrong

- **"npm is not recognized":** install Node.js, then close and reopen the terminal.
- **PowerShell says running scripts is disabled:** type `npm.cmd` instead of `npm`, for example `npm.cmd run dev`.
- **The address is different:** if port 5173 is busy, Vite picks another one. Use the address shown in the terminal.

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the site for development |
| `npm run lint` | Checks the code for mistakes |
| `npm run build` | Builds the finished site into `dist` |
| `npm run preview` | Shows the built site on your computer (run the build first) |

## Pages

| Address | Page |
| --- | --- |
| `/` | Home |
| `/destinations` | All places, with search and filters |
| `/destinations/areas` | Areas of the Jimma Zone |
| `/destinations/:id` | One place, with photos and a map |
| `/jimma-city` | Jimma City |
| `/jimma-zone` | Jimma Zone |
| `/experiences` | Things to do |
| `/culture` | Culture |
| `/gallery` | Photo gallery |
| `/travel-guide` | Travel guide |
| `/about` | About |
| `/contact` | Contact |

## Where things are

```text
public/
  images/        Photos
  video/         Homepage video (wide for computers, tall for phones)
src/
  components/    Shared parts, such as the menu, cards and map
  components/home/  Homepage sections
  data/          Text, places, gallery and photo credits
  hooks/         Small shared React helpers
  layouts/       The frame around every page
  pages/         One file for each page
  App.jsx        Page addresses
  index.css      Colours, fonts and styles
```

### Change the content

- **Places:** edit `src/data/destinations.js`. Set `coordinatePrecision` to `'exact'` only when you have confirmed the location. Otherwise use `'area'`.
- **Gallery:** edit `src/data/gallery.js`.
- **Photos:** put the file in `public/images`, then add its source and credit to `src/data/imageSources.js`.
- **Menu:** edit `src/data/navigation.js`.

## Built with

React, React Router, Vite, Tailwind CSS, Leaflet and Lucide icons.

## Put it online

Run `npm run build` and upload the `dist` folder to a static host. Set the host to send every address to `index.html`, or pages such as `/gallery` will fail when someone opens them directly.

## Still to do

- The contact form checks what people type but doesn't send messages yet.
- Get permission from the creator of the homepage video.
- Check Esri's terms for the satellite photos before launch.
- Confirm the map locations of Lake Boye, Jimma Museum and the central market.

## Credits

Photo sources are listed in `src/data/imageSources.js`. Satellite photos come from Esri, and the street map comes from OpenStreetMap contributors. Check each photo's licence before you reuse it.
