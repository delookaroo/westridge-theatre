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
    title: "Fall Play Title (Edit Me)",
    auditions: "September 8 – 10, 2026 (3:30 PM – 5:00 PM)",
    showDates: "November 5 – 7, 2026 at 7:00 PM",
    posterImage: "" // Example: "images/current-season/fall-play.jpg"
  },
  {
    title: "Winter Production Title (Edit Me)",
    auditions: "November 16 – 18, 2026 (3:30 PM – 5:00 PM)",
    showDates: "January 28 – 30, 2027 at 7:00 PM",
    posterImage: "" // Example: "images/current-season/winter-show.jpg"
  },
  {
    title: "Spring Musical Title (Edit Me)",
    auditions: "January 11 – 14, 2027 (3:30 PM – 5:30 PM)",
    showDates: "March 25 – 27, 2027 at 7:00 PM",
    posterImage: "" // Example: "images/current-season/spring-musical.jpg"
  },
  {
    title: "One-Act / Showcase Title (Edit Me)",
    auditions: "March 29 – 30, 2027 (3:30 PM – 5:00 PM)",
    showDates: "May 13 – 14, 2027 at 7:00 PM",
    posterImage: "" // Example: "images/current-season/spring-showcase.jpg"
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
        title: "Show 1 Title (2018 - 2019)",
        folder: "images/past-shows/2018-2019/show1/",
        placeholderCount: 21,
        images: []
      },
      {
        title: "Show 2 Title (2018 - 2019)",
        folder: "images/past-shows/2018-2019/show2/",
        placeholderCount: 21,
        images: []
      },
      {
        title: "Show 3 Title (2018 - 2019)",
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
        title: "Show 1 Title (2019 - 2020)",
        folder: "images/past-shows/2019-2020/show1/",
        placeholderCount: 21,
        images: []
      },
      {
        title: "Show 2 Title (2019 - 2020)",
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
        title: "Show 1 Title (2020 - 2021)",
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
        title: "Show 1 Title (2021 - 2022)",
        folder: "images/past-shows/2021-2022/show1/",
        placeholderCount: 21,
        images: []
      },
      {
        title: "Show 2 Title (2021 - 2022)",
        folder: "images/past-shows/2021-2022/show2/",
        placeholderCount: 21,
        images: []
      },
      {
        title: "Show 3 Title (2021 - 2022)",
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
        title: "Show 1 Title (2022 - 2023)",
        folder: "images/past-shows/2022-2023/show1/",
        placeholderCount: 21,
        images: []
      },
      {
        title: "Show 2 Title (2022 - 2023)",
        folder: "images/past-shows/2022-2023/show2/",
        placeholderCount: 21,
        images: []
      },
      {
        title: "Show 3 Title (2022 - 2023)",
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
        title: "Show 1 Title (2023 - 2024)",
        folder: "images/past-shows/2023-2024/show1/",
        placeholderCount: 21,
        images: []
      },
      {
        title: "Show 2 Title (2023 - 2024)",
        folder: "images/past-shows/2023-2024/show2/",
        placeholderCount: 21,
        images: []
      },
      {
        title: "Show 3 Title (2023 - 2024)",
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
        title: "Show 1 Title (2024 - 2025)",
        folder: "images/past-shows/2024-2025/show1/",
        placeholderCount: 21,
        images: []
      },
      {
        title: "Show 2 Title (2024 - 2025)",
        folder: "images/past-shows/2024-2025/show2/",
        placeholderCount: 21,
        images: []
      },
      {
        title: "Show 3 Title (2024 - 2025)",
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
        title: "Show 1 Title (2025 - 2026)",
        folder: "images/past-shows/2025-2026/show1/",
        placeholderCount: 21,
        images: []
      },
      {
        title: "Show 2 Title (2025 - 2026)",
        folder: "images/past-shows/2025-2026/show2/",
        placeholderCount: 21,
        images: []
      },
      {
        title: "Show 3 Title (2025 - 2026)",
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
        title: "Show 1 Title (2026 - 2027)",
        folder: "images/past-shows/2026-2027/show1/",
        placeholderCount: 21,
        images: []
      },
      {
        title: "Show 2 Title (2026 - 2027)",
        folder: "images/past-shows/2026-2027/show2/",
        placeholderCount: 21,
        images: []
      },
      {
        title: "Show 3 Title (2026 - 2027)",
        folder: "images/past-shows/2026-2027/show3/",
        placeholderCount: 21,
        images: []
      }
    ]
  }
];
