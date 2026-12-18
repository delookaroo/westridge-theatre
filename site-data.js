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
     title: "Bad Ideas for Bad \nTelevision Shows",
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
     showDates: "Tuesday, April 27 @ 7 p.m.\nFriday, April 30 @ 7 p.m.\nSaturday, May 1 @ 7 p.m.",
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
        images: ["mattress1.jpg", "mattress2.jpg", "mattress3.jpg", "mattress4.jpg", "mattress5.jpg", "mattress6.jpg", "mattress7.jpg", "mattress8.jpg", "mattress9.jpg", "mattress10.jpg", "mattress11.jpg", "mattress12.jpg", "mattress13.jpg", "mattress14.jpg", "mattress15.jpg", "mattress16.jpg", "mattress17.jpg", "mattress18.jpg", "mattress19.jpg", "mattress20.jpg", "mattress21.jpg"]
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
        images: ["bocon1.jpg"]
      },
      {
        title: "​Into the Woods Jr (May 2010)",
        folder: "images/past-shows/2009-2010/show2/",
        placeholderCount: 21,
        images: ["woods1.jpg", "woods2.jpg", "woods3.jpg", "woods4.jpg", "woods5.jpg", "woods6.jpg", "woods7.jpg", "woods8.jpg", "woods9.jpg", "woods10.jpg", "woods11.jpg", "woods12.jpg", "woods13.jpg", "woods14.jpg", "woods15.jpg", "woods16.jpg", "woods17.jpg", "woods18.jpg", "woods19.jpg", "woods20.jpg", "woods21.jpg", "woods22.jpg"]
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
        images: ["poetry1.jpg"]
      },
      {
        title: "​The Jellybean Conspiracy (January 2011)",
        folder: "images/past-shows/2010-2011/show2/",
        placeholderCount: 21,
        images: ["jellybean1.jpg"]
      },
      {
        title: "The Music Man Junior (May 2011)",
        folder: "images/past-shows/2010-2011/show3/",
        placeholderCount: 21,
        images: ["musicman1.jpg"]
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
        images: ["toilet1.jpg"]
      },
      {
        title: "​Walk, Don't Ride! (January 2012)",
        folder: "images/past-shows/2011-2012/show2/",
        placeholderCount: 21,
        images: ["walk1.jpg", "walk2.jpg"]
      },
      {
        title: "Seussical the Musical Jr (May 2012)",
        folder: "images/past-shows/2011-2012/show3/",
        placeholderCount: 21,
        images: ["seuss1.jpg", "seuss2.jpg", "seuss3.jpg", "seuss4.jpg", "seuss5.jpg", "seuss6.jpg", "seuss7.jpg", "seuss8.jpg", "seuss9.jpg", "seuss10.jpg", "seuss11.jpg", "seuss12.jpg", "seuss13.jpg", "seuss14.jpg", "seuss15.jpg", "seuss16.jpg", "seuss17.jpg", "seuss18.jpg", "seuss19.jpg", "seuss20.jpg", "seuss21.jpg", "seuss22.jfif", "seuss23.jpg"]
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
        images: ["darcy1.jpg", "darcy2.jpg", "darcy3.jpg", "darcy4.jpg", "darcy5.jpg", "darcy6.jpg", "darcy7.jpg", "darcy8.jpg", "darcy9.jpg", "darcy10.jpg", "darcy11.jpg", "darcy12.jpg", "darcy13.jpg", "darcy14.jpg", "darcy15.jpg", "darcy16.jpg", "darcy17.jpg", "darcy18.jpg", "darcy19.jpg", "darcy20.jpg", "darcy21.jpg"]
      },
      {
        title: "​Lilies in the Valley (January 2013)",
        folder: "images/past-shows/2012-2013/show2/",
        placeholderCount: 21,
        images: ["lilies1.jpg", "lilies2.jpg", "lilies3.jpg", "lilies4.jpg", "lilies5.jpg", "lilies6.jpg", "lilies7.jpg", "lilies8.jpg", "lilies9.jpg", "lilies10.jpg", "lilies11.jpg", "lilies12.jpg", "lilies13.jpg", "lilies14.jpg", "lilies15.jpg", "lilies16.jpg", "lilies17.jpg", "lilies18.jpg", "lilies19.jpg", "lilies20.jpg", "lilies21.jpg", "lilies22.jpg"]
      },
      {
        title: "Oklahoma (May 2013)",
        folder: "images/past-shows/2012-2013/show3/",
        placeholderCount: 21,
        images: ["oklahoma1.jpeg", "oklahoma2.jpg", "oklahoma3.jpg", "oklahoma4.jpg", "oklahoma5.jpg", "oklahoma6.jpg", "oklahoma7.jpg", "oklahoma8.jpg", "oklahoma9.jpg", "oklahoma10.jpg", "oklahoma11.jpg", "oklahoma12.jpg", "oklahoma13.jpg", "oklahoma14.jpg", "oklahoma15.jpg", "oklahoma16.jpg", "oklahoma17.jpg", "oklahoma18.jpg", "oklahoma19.jpg", "oklahoma20.jpg", "oklahoma21.jpg", "oklahoma22.jpg", "oklahoma23.jpg", "oklahoma24.jpg", "oklahoma25.jpg", "oklahoma26.jpg"]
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
        images: ["cafe1.jpg"]
      },
      {
        title: "​Gran's Guide to Taking Down an Ogre (February 2014)",
        folder: "images/past-shows/2013-2014/show2/",
        placeholderCount: 21,
        images: ["gran1.jpg", "gran2.jpg", "gran3.jpg", "gran4.jpg", "gran5.jpg", "gran6.jpg", "gran7.jpg", "gran8.jpg", "gran9.jpg", "gran10.jpg", "gran11.jpg", "gran12.jpg", "gran13.jpg", "gran14.jpg", "gran15.jpg", "gran16.jpg", "gran17.jpg", "gran18.jpg", "gran19.jpg", "gran22.jfif", "gran20.jpg", "gran21.jpg"]
      },
      {
        title: "You're a Good Man, Charlie Brown (May 2014)",
        folder: "images/past-shows/2013-2014/show3/",
        placeholderCount: 21,
        images: ["charlie1.png", "charlie2.jpg", "charlie3.jpg", "charlie4.jpg", "charlie5.jpg"]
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
        images: ["shakespeare1.jpg", "shakespeare2.jpg", "shakespeare3.jpg", "shakespeare4.jpg", "shakespeare5.jpg", "shakespeare6.jpg", "shakespeare7.jpg", "shakespeare8.jpg", "shakespeare9.jpg", "shakespeare10.jpg", "shakespeare11.jpg", "shakespeare12.jpg", "shakespeare13.jpg", "shakespeare14.jpg", "shakespeare15.jpg", "shakespeare16.jpg", "shakespeare17.jpg", "shakespeare18.jpg", "shakespeare19.jpg", "shakespeare20.jpg", "shakespeare21.jpg"]
      },
      {
        title: "​Unplugged (January 2015)",
        folder: "images/past-shows/2014-2015/show2/",
        placeholderCount: 21,
        images: ["unplug1.jpg", "unplug2.jpg", "unplug3.jpg", "unplug4.jpg", "unplug5.jpg", "unplug6.jpg", "unplug7.jpg", "unplug8.jpg", "unplug9.jpg", "unplug10.jpg", "unplug11.jpg", "unplug12.jpg", "unplug13.jpg", "unplug14.jpg", "unplug15.jpg", "unplug16.jpg", "unplug17.jpg", "unplug18.jpg", "unplug19.jpg", "unplug20.jpg", "unplug21.jpg", "unplug22.jpg", "unplug23.jpg", "unplug24.jpg", "unplug25.jpg"]
      },
      {
        title: "Xanadu (May 2015)",
        folder: "images/past-shows/2014-2015/show3/",
        placeholderCount: 21,
        images: ["xanadu1.jpg", "xanadu2.jfif", "xanadu3.jpg", "xanadu4.jpg", "xanadu5.jpg", "xanadu6.jpg", "xanadu7.jpg", "xanadu8.jpg", "xanadu9.jpg", "xanadu10.jpg", "xanadu11.jpg", "xanadu12.jpg", "xanadu13.jpg", "xanadu14.jpg", "xanadu15.jpg", "xanadu16.jpg", "xanadu17.jpg", "xanadu18.jpg", "xanadu19.jpg"]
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
        images: ["reasons1.jpg", "reasons2.jpg", "reasons3.jpg", "reasons4.jpg", "reasons5.jpg", "reasons6.jpg", "reasons7.jpg", "reasons8.jpg", "reasons9.jpg"]
      },
      {
        title: "​We Share a Language (February 2016)",
        folder: "images/past-shows/2015-2016/show2/",
        placeholderCount: 21,
        images: ["share1.jfif", "share2.jpg", "share3.jpg", "share4.jpg", "share5.jpg", "share6.jpg", "share7.jpg", "share8.jpg", "share9.jpg", "share10.jfif", "share11.jpg", "share13.jfif", "share12.jpg"]
      },
      {
        title: "The Lion King Jr (May 2016)",
        folder: "images/past-shows/2015-2016/show3/",
        placeholderCount: 21,
        images: ["lion1.png", "lion2.jpg", "lion3.jpg", "lion4.jpg", "lion5.jpg", "lion6.jpg", "lion7.jpg", "lion8.jpg", "lion9.jpg", "lion10.jpg", "lion11.jpg", "lion12.jpg", "lion13.jpg", "lion14.jpg", "lion15.jpg", "lion16.jpg", "lion17.jpg", "lion18.jpg", "lion19.jpg", "lion20.jpg", "lion21.jpg", "lion22.jpg", "lion23.jpg"]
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
        images: ["apocalypse1.jpg", "apocalypse2.jpg", "apocalypse3.jpg", "apocalypse4.jpg", "apocalypse5.jpg", "apocalypse6.jpg"]
      },
      {
        title: "​Nuestros Cuentos (Our Stories) (January 2017)",
        folder: "images/past-shows/2016-2017/show2/",
        placeholderCount: 21,
        images: ["our1.jpg", "our2.jpg", "our3.jpg", "our4.jpg", "our5.jpg", "our6.jpg", "our7.jpg", "our8.jpg", "our9.jpg", "our10.jpg", "our11.jpg", "our12.jpg", "our13.jpg", "our14.jpg", "our15.jpg", "our16.jpg", "our17.jpg", "our18.jpg", "our19.jpg", "our20.jpg", "our21.jpg", "our22.jpg", "our23.jpg", "our24.jpg"]
      },
      {
        title: "Monty Python's Spamalot: Young@Part (May 2017)",
        folder: "images/past-shows/2016-2017/show3/",
        placeholderCount: 21,
        images: ["spamalot1.jpg", "spamalot2.jpg", "spamalot3.jpg", "spamalot4.jpg", "spamalot5.jpg", "spamalot6.jpg", "spamalot7.jpg", "spamalot8.jpg", "spamalot9.jpg", "spamalot10.jpg", "spamalot11.jpg", "spamalot12.jpg", "spamalot13.jpg", "spamalot14.jpg", "spamalot15.jpg", "spamalot16.jpg", "spamalot17.jpg", "spamalot18.jpg"]
      },
      {
        title: "Game of Tiaras (Performance 2 Showcase) (May 2017)",
        folder: "images/past-shows/2016-2017/show4/",
        placeholderCount: 21,
        images: ["game1.jpeg", "game2.jpg", "game3.jpg", "game4.jpg", "game5.jpg", "game6.jpg", "game7.jpg", "game8.jpg", "game9.jpg", "game10.jpg", "game11.jpg", "game12.jpg", "game13.jpg", "game14.jpg", "game15.jpg", "game16.jpg", "game17.jpg", "game18.jpg", "game19.jpg", "game20.jpg", "game21.jpg"]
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
        images: ["midsummer1.jpg", "midsummer2.jpg", "midsummer3.jpg", "midsummer4.jfif"]
      },
      {
        title: "​I Am (January 2018)",
        folder: "images/past-shows/2017-2018/show2/",
        placeholderCount: 21,
        images: ["am1.jpg", "am2.jpg"]
      },
      {
        title: "Joseph and the Amazing Technicolor Dreamcoat (May 2018)",
        folder: "images/past-shows/2017-2018/show3/",
        placeholderCount: 21,
        images: ["joseph1.jpg", "joseph2.jpg", "joseph3.jpg", "joseph4.jpg", "joseph5.jpg", "joseph6.jpg", "joseph7.jpg", "joseph8.jpg", "joseph9.jpg", "joseph10.jpg", "joseph11.jpg"]
      },
      {
        title: "Bedtime Stories (As Told by Our Dad) (Who Messed Them Up) (Performance 2 Showcase) (May 2018)",
        folder: "images/past-shows/2017-2018/show4/",
        placeholderCount: 21,
        images: ["bed1.jpeg", "bed2.jpg", "bed3.jpg", "bed4.jpg", "bed5.jpg", "bed6.jpg", "bed7.jpg", "bed8.jpg", "bed9.jpg"]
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
        images: ["mermaid1.jpg", "mermaid23.png", "mermaid24.jpeg", "mermaid25.png", "mermaid2.jpg", "mermaid3.JPG", "mermaid4.jpg", "mermaid5.jpg", "mermaid6.jpg", "mermaid7.jpg", "mermaid8.jpg", "mermaid9.jpg", "mermaid10.jpg", "mermaid11.jpg", "mermaid12.jpg", "mermaid13.jpg", "mermaid14.jpg", "mermaid15.jpg", "mermaid16.jpg", "mermaid17.jpg", "mermaid18.jpg", "mermaid19.jpg", "mermaid20.jpg", "mermaid21.jpg", "mermaid22.jpg"]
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
        images: ["shrek1.png", "shrek25.jpg", "shrek26.jpg", "shrek27.jpg", "shrek28.jpg", "shrek29.jpg", "shrek30.jpg", "shrek2.jpg", "shrek3.jpg", "shrek5.jpg", "shrek6.jpg", "shrek7.jpg", "shrek8.jpg", "shrek9.jpg", "shrek10.jpg", "shrek11.jpg", "shrek12.jpg", "shrek13.jpg", "shrek14.jpg", "shrek15.jpg", "shrek16.jpg", "shrek17.jpg", "shrek18.jpg", "shrek19.jpg", "shrek20.jpg", "shrek21.jpg", "shrek22.jpg", "shrek23.jpg", "shrek24.jpg"]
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
        images: ["oz1.jpg", "oz27.jpg", "oz28.jpg", "oz29.jpg", "oz2.jpg", "oz3.jpg", "oz4.jpg", "oz5.jpg", "oz6.jpg", "oz7.jpg", "oz8.jpg", "oz9.jpg", "oz10.jpg", "oz11.jpg", "oz12.jpg", "oz13.jpg", "oz14.jpg", "oz15.jpg", "oz16.jpg", "oz17.jpg", "oz18.jpg", "oz19.jpg", "oz20.jpg", "oz21.jpg", "oz22.jpg", "oz23.jpg", "oz24.jpg", "oz25.jpg", "oz26.jpg"]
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
        images: ["matilda1.jpg", "matilda2.png", "matilda24.png", "matilda3.jpg", "matilda4.jpg", "matilda5.jpg", "matilda6.jpg", "matilda7.jpg", "matilda8.jpg", "matilda9.jpg", "matilda10.jpg", "matilda11.jpg", "matilda12.jpg", "matilda13.jpg", "matilda14.jpg", "matilda15.jpg", "matilda16.jpg", "matilda17.jpg", "matilda18.jpg", "matilda19.jpg", "matilda20.jpg", "matilda21.jpg", "matilda22.jpg", "matilda23.jpg"]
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
        images: ["fright1.png", "fright22.jpg", "fright2.jpg", "fright3.jpg", "fright4.jpg", "fright5.jpg", "fright6.jpg", "fright7.jpg", "fright8.jpg", "fright9.jpg", "fright10.jpg", "fright11.jpg", "fright12.jpg", "fright13.jpg", "fright14.jpg", "fright15.jpg", "fright16.jpg", "fright17.jpg", "fright18.jpg", "fright19.jpg", "fright20.jpg", "fright21.jpg"]
      },
      {
        title: "The Snow Must Go On (December 2025)",
        folder: "images/past-shows/2025-2026/show2/",
        placeholderCount: 21,
        images: ["snow1.jpg", "snow22.jpg", "snow2.jpg", "snow3.jpg", "snow4.jpg", "snow5.jpg", "snow6.jpg", "snow7.jpg", "snow8.jpg", "snow9.jpg", "snow10.jpg", "snow11.jpg", "snow12.jpg", "snow13.jpg", "snow14.jpg", "snow15.jpg", "snow16.jpg", "snow17.jpg", "snow18.jpg", "snow19.jpg", "snow20.jpg", "snow21.jpg"]
      },
      {
        title: "Beauty and the Beast Jr (May 2026)​",
        folder: "images/past-shows/2025-2026/show3/",
        placeholderCount: 21,
        images: ["beast1.png", "beast22.jpg", "beast23.jpg", "beast24.jpg", "beast25.jpg", "beast26.jpg", "beast2.jpg", "beast3.jpg", "beast4.jpg", "beast5.jpg", "beast6.jpg", "beast7.jpg", "beast8.jpg", "beast9.jpg", "beast10.jpg", "beast11.jpg", "beast12.jpg", "beast13.jpg", "beast14.jpg", "beast15.jpg", "beast16.jpg", "beast17.jpg", "beast18.jpg", "beast19.jpg", "beast20.jpg", "beast21.jpg"]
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
        images: ["ghoul1.png", "ghoul22.jpg", "ghoul23.jpg", "ghoul2.jpg", "ghoul3.jpg", "ghoul4.jpg", "ghoul5.jpg", "ghoul6.jpg", "ghoul7.jpg", "ghoul8.jpg", "ghoul9.jpg", "ghoul10.jpg", "ghoul11.jpg", "ghoul12.jpg", "ghoul13.jpg", "ghoul14.jpg", "ghoul15.jpg", "ghoul16.jpg", "ghoul17.jpg", "ghoul18.jpg", "ghoul19.jpg", "ghoul20.jpg", "ghoul21.jpg"]
      },
      {
        title: "Bad Ideas for Bad Television Shows (November 2026)",
        folder: "images/past-shows/2026-2027/show2/",
        placeholderCount: 21,
        images: ["ideas1.png", "ideas2.jpg", "ideas3.jpg", "ideas24.jpg", "ideas4.png", "ideas5.png", "ideas6.png", "ideas7.png", "ideas8.png", "ideas9.png", "ideas10.png", "ideas11.png", "ideas12.png", "ideas13.png", "ideas14.png", "ideas15.png", "ideas16.png", "ideas17.png", "ideas18.png", "ideas19.png", "ideas20.png", "ideas21.png", "ideas22.png", "ideas23.jpg"]
      },
      {
        title: "Willy Wonka Jr (April 2027)",
        folder: "images/past-shows/2026-2027/show3/",
        placeholderCount: 0,
        images: ["wonka1.png", "wonka2.png", "wonka3.png"]
      }
    ]
  }
];
