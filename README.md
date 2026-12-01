# Westridge Theatre website

A responsive, static website for the Westridge Middle School Theatre Department. The pages are plain HTML/CSS/JavaScript, so show information is easy to edit and no build step or framework is required.

## Pages

- `index.html` — Current Season (four productions)
- `past-shows.html` — links to each school-year archive
- `about.html` — department and director details
- `gallery.html?year=YYYY-YYYY` — reusable gallery page for each school year

## Update the current season

Edit `seasonShows` in `site-data.js`. Change each show's `title`, `auditions`, `dates`, and `poster` path. Add the poster file at that path (the starter paths are in `images/current-season/`). The four entries render in order with details/poster alternating left and right.

## Add show photos

Each past-show entry in `schoolYears` in `site-data.js` contains its display label and show names. The archive gallery automatically provides 21 photo slots for every show. Add JPG files to the matching folder using two-digit filenames, for example:

```text
images/past-shows/2018-2019/show-1/01.jpg
images/past-shows/2018-2019/show-1/02.jpg
...
images/past-shows/2018-2019/show-1/21.jpg
```

Repeat with `show-2`, `show-3`, etc. Missing images appear as placeholders, so you can upload photos gradually. To add or remove a show's section, edit that year's `shows` array.

## Add a school year

Add an object to `schoolYears` in `site-data.js` with a unique hyphenated `slug`, a human-readable `label`, and a `shows` array. The Past Shows link and matching gallery page are created automatically; the gallery page uses the slug to find the image folders. No separate HTML page is needed for each year.

## Run locally

Open `index.html` in a browser, or serve this folder with any static web server. The site can be hosted on GitHub Pages.
