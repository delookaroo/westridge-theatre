/* ============================================================================
   WESTRIDGE THEATRE - SITE DATA
   ----------------------------------------------------------------------------
   Edit THIS file whenever you want to:
   1. Update the 4 shows, dates, and posters on the Current Season page.
   2. Add a new School Year button + gallery page to Past Shows.
   3. Update show names and add photo filenames to any school year.
   ============================================================================ */

/* ----------------------------------------------------------------------------
   1. CURRENT SEASON SHOWS (4 Shows)
   - Show 1 & 3 automatically display: Text on LEFT, Poster on RIGHT
   - Show 2 & 4 automatically display: Poster on LEFT, Text on RIGHT
   - Put your poster image in the "images/current-season/" folder and type
     the path in posterImage (for example: "images/current-season/show1.jpg").
   ---------------------------------------------------------------------------- */
const CURRENT_SEASON_SHOWS = [
  {
     title: "Too Ghoul for School!",
     auditions: "Wednesday, August 19 @ 3:45 p.m.\nThursday, August 20 @ 3:45 p.m.\nAuditions will be held in Room 19 after school.",
     showDates: "Thursday, October 1 @ 7 p.m.\nFriday, October 2 @ 7 p.m.\nSaturday, October 3 @ 2 p.m.",
     posterImage: "images/current-season/tooghoul.png" // Example: "images/current-season/fall-play.jpg"
  },
  {
     title: "Bad Ideas for Bad Television Shows",
     auditions: "Monday, October 5 @ 3:45 p.m.\nTuesday, October 6 @ 3:45 p.m.\nAuditions will be held in Room 19 after school.",
     showDates: "Saturday, November 14 @ 2 p.m.\nMonday, November 16 @ 7 p.m.\nTuesday, November 17 @ 7 p.m.",
     posterImage: "images/current-season/badideas.png" // Example: "images/current-season/winter-show.jpg"
  },
  {
     title: "Songs From Your Childhood\nMusical Revue",
     auditionsLabel: "Rehearsals",
     auditions: "Wednesday, March 10 @ 3:45 p.m.\nMonday, March 22 @ 3:45 p.m.\nTuesday, March 23 @ 3:45 p.m.\nRehearsals will be held in the back gym after school.",
     showDatesLabel: "Show Date",
     showDates: "Wednesday, March 24 @ 7 p.m.",
     posterImage: "images/current-season/childhood.jpg" // Example: "images/current-season/spring-musical.jpg"
  },
  {
     title: "Willy Wonka Jr",
     auditions: "Monday, January 11 @ 3:45 p.m.\nTuesday, January 12 @ 3:45 p.m.\nAuditions will be held in Room 19 after school.",
     showDates: "Tuesday, April 27 @ 7 p.m.\nFriday, April 30 @ 7 p.m.\nSaturday, May 1 @ 2 p.m.",
     posterImage: "images/current-season/willywonka.png" // Example: "images/current-season/spring-showcase.jpg"
  }
];

/* ----------------------------------------------------------------------------
   2. PAST SHOWS BY SCHOOL YEAR
   ----------------------------------------------------------------------------
   HOW TO ADD A NEW SCHOOL YEAR LATER:
   Copy one of the school year blocks below, paste it at the bottom (or top),
   and change its "id", "label", and "shows". It will automatically appear on
   the Past Shows page AND get its own gallery page!

   HOW TO ADD PHOTOS TO A SHOW:
   1. Put your photos in a folder, e.g., "images/past-shows/2018-2019/show1/"
   2. Set folder: "images/past-shows/2018-2019/show1/"
   3. List your filenames inside images: ["photo1.jpg", "photo2.jpg", ...]
   (While images: [] is empty, the page displays 21 clean placeholder slots.)
   ---------------------------------------------------------------------------- */
const PAST_SHOWS_YEARS = [
  {
    id: "2018-2019",
    label: "2018 - 2019 School Year",
    shows: [
      {
        title: "Me, My Selfie, and I (December 2018)",
        folder: "images/past-shows/2018-2019/show1/",
        placeholderCount: 21,
        images: ["selfie1.png", "selfie2.png", "selfie3.jpg", "selfie4.jpg", "selfie5.jpg", "selfie6.jpg", "selfie7.jpg", "selfie8.jpg", "selfie9.jpg", "selfie10.jpg", "selfie11.jpg", "selfie12.jpg", "selfie13.jpg", "selfie14.jpg", "selfie15.jpg", "selfie16.jpg", "selfie17.jpg", "selfie18.jpg", "selfie19.jpg", "selfie20.jpg", "selfie21.jpg", "selfie22.jpg", "selfie23.jpg", "selfie24.jpg"]
      },
      {
        title: "​In a Grove: Four Japanese Ghost Stories (March 2019)",
        folder: "images/past-shows/2018-2019/show2/",
        placeholderCount: 21,
        images: ["ghost1.jpg", "ghost2.jpg", "ghost3.jpg", "ghost4.jpg", "ghost5.jpg", "ghost6.jpg", "ghost7.jpg", "ghost8.jpg", "ghost9.jpg", "ghost10.jpg", "ghost11.jpg", "ghost12.jpg", "ghost13.jpg", "ghost14.jpg", "ghost15.jpg", "ghost16.jpg", "ghost17.jpg", "ghost18.jpg", "ghost19.jpg", "ghost20.jpg", "ghost21.jpg", "ghost22.jpg"]
      },
      {
        title: "The Addams Family Young@Part (May 2019)",
        folder: "images/past-shows/2018-2019/show3/",
        placeholderCount: 21,
        images: []
      }
    ]
  },
  {
    id: "2019-2020",
    label: "2019 - 2020 School Year",
    shows: [
      {
        title: "That's Not How I Remember It (November 2019)",
        folder: "images/past-shows/2019-2020/show1/",
        placeholderCount: 21,
        images: []
      },
      {
        title: "The Brothers Grimm Spectaculathon (February 2020)",
        folder: "images/past-shows/2019-2020/show2/",
        placeholderCount: 21,
        images: []
      }
    ]
  },
  {
    id: "2020-2021",
    label: "2020 - 2021 School Year",
    shows: [
      {
        title: "Bad Ideas for Bad Television Shows (May 2021)",
        folder: "images/past-shows/2020-2021/show1/",
        placeholderCount: 21,
        images: []
      }
    ]
  },
  {
    id: "2021-2022",
    label: "2021 - 2022 School Year",
    shows: [
      {
        title: "​The Greek Mythology Olympiaganza & Aesop's Clinic (November 2021)​",
        folder: "images/past-shows/2021-2022/show1/",
        placeholderCount: 21,
        images: []
      },
      {
        title: "10 Ways to Survive the Zombie Apocalypse & How to Survive a Shark Attack: 21 Basic Rules (February 2022)​",
        folder: "images/past-shows/2021-2022/show2/",
        placeholderCount: 21,
        images: []
      },
      {
        title: "The Little Mermaid Jr (May 2022)",
        folder: "images/past-shows/2021-2022/show3/",
        placeholderCount: 21,
        images: []
      }
    ]
  },
  {
    id: "2022-2023",
    label: "2022 - 2023 School Year",
    shows: [
      {
        title: "The Tales of Five Princesses (November 2022)",
        folder: "images/past-shows/2022-2023/show1/",
        placeholderCount: 21,
        images: []
      },
      {
        title: "Bedtime Stories (As Told by Our Dad) (Who Messed Them Up) (December 2022)",
        folder: "images/past-shows/2022-2023/show2/",
        placeholderCount: 21,
        images: []
      },
      {
        title: "Shrek the Musical Jr (April 2023)",
        folder: "images/past-shows/2022-2023/show3/",
        placeholderCount: 21,
        images: []
      }
    ]
  },
  {
    id: "2023-2024",
    label: "2023 - 2024 School Year",
    shows: [
      {
        title: "Game of Tiaras (November 2023)",
        folder: "images/past-shows/2023-2024/show1/",
        placeholderCount: 21,
        images: []
      },
      {
        title: "Big Bad (December 2023)",
        folder: "images/past-shows/2023-2024/show2/",
        placeholderCount: 21,
        images: []
      },
      {
        title: "The Wizard of Oz: Youth Edition (April 2024)",
        folder: "images/past-shows/2023-2024/show3/",
        placeholderCount: 21,
        images: []
      }
    ]
  },
  {
    id: "2024-2025",
    label: "2024 - 2025 School Year",
    shows: [
      {
        title: "Halloween Spooktaculathon (October 2024)​",
        folder: "images/past-shows/2024-2025/show1/",
        placeholderCount: 21,
        images: []
      },
      {
        title: "Holiday Spectaculathon (December 2024)",
        folder: "images/past-shows/2024-2025/show2/",
        placeholderCount: 21,
        images: []
      },
      {
        title: "Matilda Jr (May 2025)​",
        folder: "images/past-shows/2024-2025/show3/",
        placeholderCount: 21,
        images: []
      }
    ]
  },
  {
    id: "2025-2026",
    label: "2025 - 2026 School Year",
    shows: [
      {
        title: "Stage Fright (October 2025)​",
        folder: "images/past-shows/2025-2026/show1/",
        placeholderCount: 21,
        images: []
      },
      {
        title: "The Snow Must Go On (December 2025)",
        folder: "images/past-shows/2025-2026/show2/",
        placeholderCount: 21,
        images: []
      },
      {
        title: "Beauty and the Beast Jr (May 2026)​",
        folder: "images/past-shows/2025-2026/show3/",
        placeholderCount: 21,
        images: []
      }
    ]
  },
  {
    id: "2026-2027",
    label: "2026 - 2027 School Year",
    shows: [
      {
        title: "Too Ghoul for School! (October 2026)",
        folder: "images/past-shows/2026-2027/show1/",
        placeholderCount: 21,
        images: []
      },
      {
        title: "Bad Ideas for Bad Television Shows (November 2026)",
        folder: "images/past-shows/2026-2027/show2/",
        placeholderCount: 21,
        images: []
      },
      {
        title: "Willy Wonka Jr (April 2027)",
        folder: "images/past-shows/2026-2027/show3/",
        placeholderCount: 0,
        images: []
      }
    ]
  }
];
