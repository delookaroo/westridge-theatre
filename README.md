How to Easily Update Everything Each Year

Updating the 4 Current Season Shows (site-data.js):
Put your poster files in images/current-season/.
Open site-data.js and edit CURRENT_SEASON_SHOWS (title, audition dates, show dates, and posterImage).
The alternating layout (Text Left / Poster Right, then Poster Left / Text Right) updates automatically.

Adding Photos & Show Titles to Past Shows (site-data.js):
Drop your show photos into the folder listed for that show (for example, images/past-shows/2018-2019/show1/).
Update title to the real name of the play or musical.
List the filenames inside images: ["photo1.jpg", "photo2.jpg", ...]. You can add 21, 50, or as many photos as you want, and visitors can click any photo to view it full-size.

Adding a Brand-New School Year (site-data.js):
Copy one of the year objects in PAST_SHOWS_YEARS (e.g., the 2026-2027 block), paste it at the bottom, and rename id and label (such as "2027-2028" and "2027 - 2028 School Year").
Saving site-data.js immediately adds the new button on the Past Shows page and creates its matching gallery page—no new HTML files needed!

Previewing & Hosting:
Double-click index.html to test it directly on your computer, or upload the entire westridge-theatre folder to any free static host like GitHub Pages, Netlify, or your school web server.
