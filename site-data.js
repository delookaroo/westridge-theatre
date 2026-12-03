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
    id: "2008-2009",
    label: "2008 - 2009 School Year",
    shows: [
      {
        title: "Once Upon a Mattress (May 2009)",
        folder: "images/past-shows/2008-2009/show1/",
        placeholderCount: 21,
        images: []
      }
    ]
   },
   {
    id: "2009-2010",
    label: "2009 - 2010 School Year",
    shows: [
      {
        title: "Bocón (January 2010)",
        folder: "images/past-shows/2009-2010/show1/",
        placeholderCount: 21,
        images: []
      },
      {
        title: "​Into the Woods Jr (May 2010)",
        folder: "images/past-shows/2009-2010/show2/",
        placeholderCount: 21,
        images: []
      }
    ]
   },
   {
    id: "2010-2011",
    label: "2010 - 2011 School Year",
    shows: [
      {
        title: "Nothing Says I Love You Like Bad Poetry (October 2010)",
        folder: "images/past-shows/2010-2011/show1/",
        placeholderCount: 21,
        images: []
      },
      {
        title: "​The Jellybean Conspiracy (January 2011)",
        folder: "images/past-shows/2010-2011/show2/",
        placeholderCount: 21,
        images: []
      },
      {
        title: "The Music Man Junior (May 2011)",
        folder: "images/past-shows/2010-2011/show3/",
        placeholderCount: 21,
        images: []
      }
    ]
   },
   {
    id: "2011-2012",
    label: "2011 - 2012 School Year",
    shows: [
      {
        title: "Thank You for Flushing My Head in the Toilet (October 2011)",
        folder: "images/past-shows/2011-2012/show1/",
        placeholderCount: 21,
        images: []
      },
      {
        title: "​Walk, Don't Ride! (January 2012)",
        folder: "images/past-shows/2011-2012/show2/",
        placeholderCount: 21,
        images: []
      },
      {
        title: "Seussical the Musical Jr (May 2012)",
        folder: "images/past-shows/2011-2012/show3/",
        placeholderCount: 21,
        images: []
      }
    ]
   },
   {
    id: "2012-2013",
    label: "2012 - 2013 School Year",
    shows: [
      {
        title: "Darcy's Cinematic Life (October 2012)",
        folder: "images/past-shows/2012-2013/show1/",
        placeholderCount: 21,
        images: []
      },
      {
        title: "​Lilies in the Valley (January 2013)",
        folder: "images/past-shows/2012-2013/show2/",
        placeholderCount: 21,
        images: []
      },
      {
        title: "Oklahoma (May 2013)",
        folder: "images/past-shows/2012-2013/show3/",
        placeholderCount: 21,
        images: []
      }
    ]
   },
   {
    id: "2013-2014",
    label: "2013 - 2014 School Year",
    shows: [
      {
        title: "Café Murder (October 2013)",
        folder: "images/past-shows/2013-2014/show1/",
        placeholderCount: 21,
        images: []
      },
      {
        title: "​Gran's Guide to Taking Down an Ogre (February 2014)",
        folder: "images/past-shows/2013-2014/show2/",
        placeholderCount: 21,
        images: []
      },
      {
        title: "You're a Good Man, Charlie Brown (May 2014)",
        folder: "images/past-shows/2013-2014/show3/",
        placeholderCount: 21,
        images: []
      }
    ]
   },
   {
    id: "2014-2015",
    label: "2014 - 2015 School Year",
    shows: [
      {
        title: "I Hate Shakespeare (October 2014)",
        folder: "images/past-shows/2014-2015/show1/",
        placeholderCount: 21,
        images: []
      },
      {
        title: "​Unplugged (January 2015)",
        folder: "images/past-shows/2014-2015/show2/",
        placeholderCount: 21,
        images: []
      },
      {
        title: "Xanadu (May 2015)",
        folder: "images/past-shows/2014-2015/show3/",
        placeholderCount: 21,
        images: []
      }
    ]
   },
   {
    id: "2015-2016",
    label: "2015 - 2016 School Year",
    shows: [
      {
        title: "30 Reasons Not to Be in a Play (October 2015)",
        folder: "images/past-shows/2015-2016/show1/",
        placeholderCount: 21,
        images: []
      },
      {
        title: "​We Share a Language (February 2016)",
        folder: "images/past-shows/2015-2016/show2/",
        placeholderCount: 21,
        images: []
      },
      {
        title: "The Lion King Jr (May 2016)",
        folder: "images/past-shows/2015-2016/show3/",
        placeholderCount: 21,
        images: []
      }
    ]
   },
   {
    id: "2016-2017",
    label: "2016 - 2017 School Year",
    shows: [
      {
        title: "10 Ways to Survive the Zombie Apocalypse (October 2016)",
        folder: "images/past-shows/2016-2017/show1/",
        placeholderCount: 21,
        images: []
      },
      {
        title: "​Nuestros Cuentos (Our Stories) (January 2017)",
        folder: "images/past-shows/2016-2017/show2/",
        placeholderCount: 21,
        images: []
      },
      {
        title: "Monty Python's Spamalot: Young@Part (May 2017)",
        folder: "images/past-shows/2016-2017/show3/",
        placeholderCount: 21,
        images: []
      },
      {
        title: "Game of Tiaras (Performance 2 Showcase) (May 2017)",
        folder: "images/past-shows/2016-2017/show4/",
        placeholderCount: 21,
        images: []
      }
    ]
   },
   {
    id: "2017-2018",
    label: "2017 - 2018 School Year",
    shows: [
      {
        title: "A Midsummer Night's Dream (October 2017)",
        folder: "images/past-shows/2017-2018/show1/",
        placeholderCount: 21,
        images: []
      },
      {
        title: "​I Am (January 2018)",
        folder: "images/past-shows/2017-2018/show2/",
        placeholderCount: 21,
        images: []
      },
      {
        title: "Joseph and the Amazing Technicolor Dreamcoat (May 2018)",
        folder: "images/past-shows/2017-2018/show3/",
        placeholderCount: 21,
        images: []
      },
      {
        title: "Bedtime Stories (As Told By Our Dad) (Who Messed Them Up) (Performance 2 Showcase) (May 2018)",
        folder: "images/past-shows/2017-2018/show4/",
        placeholderCount: 21,
        images: []
      }
    ]
  },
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
        images: ["addams1.jpg", "addams2.jpg", "addams3.jpg", "addams4.jpg", "addams5.jpg", "addams6.jpg", "addams7.JPG", "addams8.JPG", "addams9.jpg", "addams10.jpg", "addams11.jpg", "addams12.jpg", "addams13.jpg", "addams14.jpg", "addams15.jpg", "addams16.jpg", "addams17.jpg", "addams18.jpg", "addams19.jpg", "addams20.jpg", "addams21.jpg"]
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
        images: ["remember1.jpg", "remember2.jpg", "remember3.jpg", "remember4.jpg", "remember5.jpg", "remember6.jpg", "remember7.jpg", "remember8.jpg", "remember9.jpg", "remember10.jpg", "remember11.jpg", "remember12.JPG", "remember13.jpg", "remember14.jpg", "remember15.JPG", "remember16.jpg", "remember17.jpg", "remember18.jpg", "remember19.jpg", "remember20.jpg", "remember21.jpg"]
      },
      {
        title: "The Brothers Grimm Spectaculathon (February 2020)",
        folder: "images/past-shows/2019-2020/show2/",
        placeholderCount: 21,
        images: ["grimm1.jpg", "grimm2.jpg", "grimm3.jpg", "grimm4.jpg", "grimm5.jpg", "grimm6.jpg", "grimm7.jpg", "grimm8.jpg", "grimm9.jpg", "grimm10.jpg", "grimm11.jpg", "grimm12.jpg", "grimm13.jpg", "grimm14.jpg", "grimm15.jpg", "grimm16.jpg", "grimm17.JPG", "grimm18.jpg", "grimm19.jpg", "grimm20.JPG", "grimm21.jpg", "grimm22.JPG", "grimm23.JPG", "grimm24.jpg"]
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
        images: ["tv1.png", "tv2.jpg", "tv3.jpg", "tv4.jpg", "tv5.jpg", "tv6.jpg", "tv7.jpg", "tv8.jpg", "tv9.jpg", "tv10.jpg", "tv11.jpg", "tv12.jpg", "tv13.jpg", "tv14.jpg", "tv15.jpg", "tv16.jpg", "tv17.jpg", "tv18.jpg", "tv19.jpg", "tv20.jpg", "tv21.jpg"]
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
        images: ["greek1.png", "greek2.jpg", "greek3.jpg", "greek4.jpg", "greek5.jpg", "greek6.jpg", "greek7.jpg", "greek8.jpg", "greek9.jpg", "greek10.jpg", "greek11.jpg", "greek12.jpg", "greek13.png", "greek14.jpg", "greek15.jpg", "greek16.jpg", "greek17.jpg", "greek18.jpg", "greek19.jpg", "greek20.JPG", "greek21.jpg", "greek22.jpg", "greek23.jpg"]
      },
      {
        title: "10 Ways to Survive the Zombie Apocalypse & How to Survive a Shark Attack: 21 Basic Rules (February 2022)​",
        folder: "images/past-shows/2021-2022/show2/",
        placeholderCount: 21,
        images: ["shark1.png", "shark2.jpg", "shark3.jpg", "shark4.jpg", "shark5.jpg", "shark6.jpg", "shark7.jpg", "shark8.jpg", "shark9.jpg", "shark10.jpg", "shark11.jpg", "shark12.jpg", "shark13.jpg", "shark14.jpg", "shark15.jpg", "shark16.jpg", "shark17.jpg", "shark18.jpg", "shark19.jpg", "shark20.jpg", "shark21.jpg", "shark22.jpg"]
      },
      {
        title: "The Little Mermaid Jr (May 2022)",
        folder: "images/past-shows/2021-2022/show3/",
        placeholderCount: 21,
        images: ["mermaid1.jpg", "mermaid2.jpg", "mermaid3.JPG", "mermaid4.jpg", "mermaid5.jpg", "mermaid6.jpg", "mermaid7.jpg", "mermaid8.jpg", "mermaid9.jpg", "mermaid10.jpg", "mermaid11.jpg", "mermaid12.jpg", "mermaid13.jpg", "mermaid14.jpg", "mermaid15.jpg", "mermaid16.jpg", "mermaid17.jpg", "mermaid18.jpg", "mermaid19.jpg", "mermaid20.jpg", "mermaid21.jpg", "mermaid22.jpg"]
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
        images: ["princess1.png", "princess2.jpg", "princess3.jpg", "princess4.jpg", "princess5.jpg", "princess6.jpg", "princess7.jpg", "princess8.jpg", "princess9.jpg", "princess10.jpg", "princess11.jpg", "princess12.jpg", "princess13.jpg", "princess14.jpg", "princess15.jpg", "princess16.jpg", "princess17.jpg", "princess18.jpg", "princess19.jpg", "princess20.jpg", "princess21.jpg"]
      },
      {
        title: "Bedtime Stories (As Told by Our Dad) (Who Messed Them Up) (December 2022)",
        folder: "images/past-shows/2022-2023/show2/",
        placeholderCount: 21,
        images: ["bedtime1.jpg", "bedtime2.png", "bedtime3.jpg", "bedtime4.jpg", "bedtime5.jpg", "bedtime6.jpg", "bedtime7.jpg", "bedtime8.jpg", "bedtime9.JPG", "bedtime10.jpg", "bedtime11.jpg", "bedtime12.jpg", "bedtime13.jpg", "bedtime14.jpg", "bedtime15.jpg", "bedtime16.jpg", "bedtime17.jpg", "bedtime18.jpg", "bedtime19.jpg", "bedtime20.jpg", "bedtime21.jpg", "bedtime22.jpg"]
      },
      {
        title: "Shrek the Musical Jr (April 2023)",
        folder: "images/past-shows/2022-2023/show3/",
        placeholderCount: 21,
        images: ["shrek1.png", "shrek2.jpg", "shrek3.jpg", "shrek5.jpg", "shrek6.jpg", "shrek7.jpg", "shrek8.jpg", "shrek9.jpg", "shrek10.jpg", "shrek11.jpg", "shrek12.jpg", "shrek13.jpg", "shrek14.jpg", "shrek15.jpg", "shrek16.jpg", "shrek17.jpg", "shrek18.jpg", "shrek19.jpg", "shrek20.jpg", "shrek21.jpg", "shrek22.jpg", "shrek23.jpg", "shrek24.jpg"]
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
        images: ["tiaras1.jpg", "tiaras2.jpg", "tiaras3.jpg", "tiaras4.jpg", "tiaras5.jpg", "tiaras6.jpg", "tiaras7.jpg", "tiaras8.jpg", "tiaras9.jpg", "tiaras10.jpg", "tiaras11.jpg", "tiaras12.jpg", "tiaras13.jpg", "tiaras14.jpg", "tiaras15.jpg", "tiaras16.jpg", "tiaras17.jpg", "tiaras18.jpg", "tiaras19.jpg", "tiaras20.jpg", "tiaras21.jpg"]
      },
      {
        title: "Big Bad (December 2023)",
        folder: "images/past-shows/2023-2024/show2/",
        placeholderCount: 21,
        images: ["bad1.png", "bad2.png", "bad3.jpg", "bad4.jpg", "bad5.jpg", "bad6.jpg", "bad7.jpg", "bad8.jpg", "bad9.jpg", "bad10.jpg", "bad11.jpg", "bad12.jpg", "bad13.jpg", "bad14.jpg", "bad15.jpg", "bad16.jpg", "bad17.jpg", "bad18.jpg", "bad19.jpg", "bad20.jpg", "bad21.jpg", "bad22.jpg"]
      },
      {
        title: "The Wizard of Oz: Youth Edition (April 2024)",
        folder: "images/past-shows/2023-2024/show3/",
        placeholderCount: 21,
        images: ["oz1.jpg", "oz2.jpg", "oz3.jpg", "oz4.jpg", "oz5.jpg", "oz6.jpg", "oz7.jpg", "oz8.jpg", "oz9.jpg", "oz10.jpg", "oz11.jpg", "oz12.jpg", "oz13.jpg", "oz14.jpg", "oz15.jpg", "oz16.jpg", "oz17.jpg", "oz18.jpg", "oz19.jpg", "oz20.jpg", "oz21.jpg", "oz22.jpg", "oz23.jpg", "oz24.jpg", "oz25.jpg", "oz26.jpg"]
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
        images: ["halloween1.png", "halloween2.jpg", "halloween3.jpg", "halloween4.jpg", "halloween5.jpg", "halloween6.jpg", "halloween7.jpg", "halloween8.jpg", "halloween9.jpg", "halloween10.jpg", "halloween11.jpg", "halloween12.jpg", "halloween13.jpg", "halloween14.jpg", "halloween15.jpg", "halloween16.jpg", "halloween17.jpg", "halloween18.jpg", "halloween19.jpg", "halloween20.jpg", "halloween21.jpg"]
      },
      {
        title: "Holiday Spectaculathon (December 2024)",
        folder: "images/past-shows/2024-2025/show2/",
        placeholderCount: 21,
        images: ["holiday1.png", "holiday2.jpg", "holiday3.jpg", "holiday4.jpg", "holiday5.jpg", "holiday6.jpg", "holiday7.jpg", "holiday8.jpg", "holiday9.jpg", "holiday10.jpg", "holiday11.jpg", "holiday12.jpg", "holiday13.jpg", "holiday14.jpg", "holiday15.jpg", "holiday16.jpg", "holiday17.jpg", "holiday18.jpg", "holiday19.jpg", "holiday20.jpg", "holiday21.jpg", "holiday22.jpg"]
      },
      {
        title: "Matilda Jr (May 2025)​",
        folder: "images/past-shows/2024-2025/show3/",
        placeholderCount: 21,
        images: ["matilda1.jpg", "matilda2.png", "matilda3.jpg", "matilda4.jpg", "matilda5.jpg", "matilda6.jpg", "matilda7.jpg", "matilda8.jpg", "matilda9.jpg", "matilda10.jpg", "matilda11.jpg", "matilda12.jpg", "matilda13.jpg", "matilda14.jpg", "matilda15.jpg", "matilda16.jpg", "matilda17.jpg", "matilda18.jpg", "matilda19.jpg", "matilda20.jpg", "matilda21.jpg", "matilda22.jpg", "matilda23.jpg"]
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
        images: ["fright1.png", "fright2.jpg", "fright3.jpg", "fright4.jpg", "fright5.jpg", "fright6.jpg", "fright7.jpg", "fright8.jpg", "fright9.jpg", "fright10.jpg", "fright11.jpg", "fright12.jpg", "fright13.jpg", "fright14.jpg", "fright15.jpg", "fright16.jpg", "fright17.jpg", "fright18.jpg", "fright19.jpg", "fright20.jpg", "fright21.jpg"]
      },
      {
        title: "The Snow Must Go On (December 2025)",
        folder: "images/past-shows/2025-2026/show2/",
        placeholderCount: 21,
        images: ["snow1.jpg", "snow2.jpg", "snow3.jpg", "snow4.jpg", "snow5.jpg", "snow6.jpg", "snow7.jpg", "snow8.jpg", "snow9.jpg", "snow10.jpg", "snow11.jpg", "snow12.jpg", "snow13.jpg", "snow14.jpg", "snow15.jpg", "snow16.jpg", "snow17.jpg", "snow18.jpg", "snow19.jpg", "snow20.jpg", "snow21.jpg"]
      },
      {
        title: "Beauty and the Beast Jr (May 2026)​",
        folder: "images/past-shows/2025-2026/show3/",
        placeholderCount: 21,
        images: ["beast1.png", "beast2.jpg", "beast3.jpg", "beast4.jpg", "beast5.jpg", "beast6.jpg", "beast7.jpg", "beast8.jpg", "beast9.jpg", "beast10.jpg", "beast11.jpg", "beast12.jpg", "beast13.jpg", "beast14.jpg", "beast15.jpg", "beast16.jpg", "beast17.jpg", "beast18.jpg", "beast19.jpg", "beast20.jpg", "beast21.jpg"]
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
        images: ["ghoul1.png", "ghoul2.jpg", "ghoul3.jpg", "ghoul4.jpg", "ghoul5.jpg", "ghoul6.jpg", "ghoul7.jpg", "ghoul8.jpg", "ghoul9.jpg", "ghoul10.jpg", "ghoul11.jpg", "ghoul12.jpg", "ghoul13.jpg", "ghoul14.jpg", "ghoul15.jpg", "ghoul16.jpg", "ghoul17.jpg", "ghoul18.jpg", "ghoul19.jpg", "ghoul20.jpg", "ghoul21.jpg"]
      },
      {
        title: "Bad Ideas for Bad Television Shows (November 2026)",
        folder: "images/past-shows/2026-2027/show2/",
        placeholderCount: 21,
        images: ["ideas1.png", "ideas2.jpg", "ideas3.jpg", "ideas4.png", "ideas5.png", "ideas6.png", "ideas7.png", "ideas8.png", "ideas9.png", "ideas10.png", "ideas11.png", "ideas12.png", "ideas13.png", "ideas14.png", "ideas15.png", "ideas16.png", "ideas17.png", "ideas18.png", "ideas19.png", "ideas20.png", "ideas21.png", "ideas22.png", "ideas23.jpg"]
      },
      {
        title: "Willy Wonka Jr (April 2027)",
        folder: "images/past-shows/2026-2027/show3/",
        placeholderCount: 0,
        images: ["wonka1.png"]
      }
    ]
  }
];
