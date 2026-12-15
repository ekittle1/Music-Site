/*
  ─────────────────────────────────────────────────────────────
  SITE CONTENT — edit this file to change what appears on the site.
  ─────────────────────────────────────────────────────────────

  To add a song:
    1. Save the album art into  assets/covers/  (a square .jpg works best).
    2. Copy one of the blocks below and fill it in.
         slug     short id, lowercase-with-dashes, must be unique
         cover    file name in assets/covers/ without the extension
         youtube  the part after "v=" in a YouTube link
                  e.g. https://www.youtube.com/watch?v=dQw4w9WgXcQ  ->  "dQw4w9WgXcQ"
                  leave "" and the site shows a "search on YouTube" link instead
         apple    optional Apple Music link, offered when YouTube won't play a song on other sites
         text     one string per paragraph
    3. Commit and push. GitHub Pages rebuilds in about a minute.

  To show Photography or Clay in the menu, set them to true in SITE.nav.
*/

window.SITE = {
  title: "Top 30 from 2026",
  author: "Evan Kittle",
  place: "Berkeley, CA",
  year: 2026,
  about:
    "These are the songs that wormed their way into my head over the past year. Whether they surprised, excited, or just straight up baffled me, these 30 songs have been the backbone of my 2026. Feel free to listen around and see what I thought of these songs too. Happy Holidays, and I love each and everyone of you seeing this page!",
  statement: ["Listen closely.", "Listen loudly.", "Listen again."],
  nav: { about: true, music: true, photography: false, clay: false },
  contact: {
    // Fill these in (or delete the line) — they show in the footer.
    email: "",
    instagram: "",
  },
};

window.SONGS = [
  {
    slug: "still-cold",
    title: "Still Cold",
    artist: "Improvement Movement",
    album: "Your Perfect Real Life",
    year: 2026,
    cover: "still-cold",
    youtube: "7gS9p_hZ4o0",
    text: [
      "Improvement Movement has been hit or miss for me, but when the song hits, it hits! This melancholy slip and slide of a song is both beautiful and haunting. The chord changes tug at your chest, leaving you waiting for resolve, only finding it when you least expect it.",
    ],
  },
  {
    slug: "uztp",
    title: "Utzp",
    artist: "Angine de Poitrine",
    album: "Vol. II",
    year: 2026,
    cover: "uztp",
    youtube: "1GX17FPk68U",
    text: [
      "This song is a real treat for those willing to give the song the time it deserves. Why am I listening to some polka music you might ask? Evan runs and works out to this song? Oh yeah you bet. This is a hidden gem in Angine de Poitrine’s discography. Often overshadowed by the crowd-igniting math rock track “Fabienk”, Utzp goes as hard if not harder in its back half.",
    ],
  },
  {
    slug: "sisse-na-djolo",
    title: "Sisse Na Djolo",
    artist: "Super Djata Band",
    album: "En Super Forme Vol. 1",
    year: 1982,
    cover: "sisse-na-djolo",
    youtube: "Ta5AbMZ91I4",
    text: [
      "I fell in love with West African music after taking a world music class in college. I love the energy that African rock has, with its cyclic, driving percussion that makes you want to jump in and dance in the living room. This song is the perfect background to warm the spirit. Put this on during cooking and try not to dance while you’re stirring the pot.",
    ],
  },
  {
    slug: "cow-song",
    title: "Cow Song",
    artist: "The New Eves",
    album: "The New Eve Is Rising",
    year: 2025,
    cover: "cow-song",
    youtube: "MovNWuNPXXE",
    text: [
      "This one’s strange, but I love it. Folksy and punk as fuck, the UK’s New Eves mix history and modernity into sonic transcendence. It’s primal, earthy, and cinematic.",
    ],
  },
  {
    slug: "dungeon-vision",
    title: "Dungeon Vision",
    artist: "Earth Tongue",
    album: "Dungeon Vision",
    year: 2026,
    cover: "dungeon-vision",
    youtube: "jGVcw-fQeik",
    text: [
      "This band has two people, guitar and drums, and no one else. How they can get that amount of sound out of two instruments is pretty baffling. Earth Tongue is a star in the galaxy that is the Australian rock scene, and sends walls of gothic riffs hurtling through space. A playlist made by a medieval torturer would have these guys featured prominently.",
    ],
  },
  {
    slug: "auto",
    title: "Auto",
    artist: "Spiral Drive & Lord Fascinator",
    album: "Reise",
    year: 2026,
    cover: "auto",
    youtube: "UcpsA2mZyR4",
    text: [
      "Biking has changed my life in some serious ways this year, and I am a full convert if anyone is wondering. I’m the bike guy now, I think. This year I wanted to set a biking goal for myself, partly as a test, and partly to get myself off my ass. I narrowed down on one that sounded actually doable living here in Berkeley: summit Everest in a month. Not fly over to Nepal, but bike up the elevation that it would take to summit Everest, broken up day by day.",
      "This song was instrumental in my success in that endeavor, leading me up and up and up, seemingly over the clouds, and breaking through into blue skies. This song propelled me up the hill time and time again.",
    ],
  },
  {
    slug: "do-we-exist",
    title: "Do We Exist?",
    artist: "Spacemoth",
    album: "Inward Eye",
    year: 2026,
    cover: "do-we-exist",
    youtube: "x0Ha1Fpv1qU",
    text: [
      "After listening to them play live on KEXP, I was a total fan. This song is a psychedelic and plucky bop about the existential question of loneliness in the universe. Fun, right? I will always adore any and all pop songs with an odd time signature. The mastermind behind the band, Maryam, is from Oakland as well, which significantly raises the chances of Maddie and I seeing SpaceMoth in 2027.",
    ],
  },
  {
    slug: "car-wash",
    title: "A Car Wash and a New Pair of Pants",
    artist: "Lizzy McAlpine",
    album: "Angel",
    year: 2026,
    cover: "car-wash",
    youtube: "6kIZrGRTV0Q",
    text: [
      "Lizzy McAlpine always figures out a way to surprise me. The chord progressions she comes up with are nothing short of magical. Words seem to flow out of her, rising and falling, breathing over top of the arrangement. In a sea of Gen Z soft-spoken indie, Lizzy is a lighthouse poking out above them all.",
    ],
  },
  {
    slug: "zero-degree-machine",
    title: "Zero Degree Machine",
    artist: "Horse Lords",
    album: "Comradely Objects",
    year: 2022,
    cover: "zero-degree-machine",
    youtube: "mmZ-jenFYps",
    text: [
      "Horse Lords produce some of the most dizzyingly intricate rock that you can find. The absolute precision required to play their highly repetitive and complex polyrhythms is damn near godlike. This song mesmerizes and transfixes, hypnotizes you in a web of musical fractals. This might be the most “music nerd” song on the list this year.",
    ],
  },
  {
    slug: "i-got-a-pill",
    title: "I Got a Pill",
    artist: "Elephant Stone",
    album: "ASHA",
    year: 2026,
    cover: "i-got-a-pill",
    youtube: "0eWuQ-R05Xg",
    text: [
      "This is easily one of my favorite feel-good tunes of the year. It’s slightly psychedelic, with a sitar strumming along to the melody. Play this on the way to a friend’s house or on the first sunny day after a long winter.",
    ],
  },
  {
    slug: "best-laid-plans",
    title: "Best Laid Plans",
    artist: "The Beths",
    album: "Straight Line Was a Lie",
    year: 2025,
    cover: "best-laid-plans",
    youtube: "bbfFDcP_bqI",
    text: [
      "These Kiwis bring a wholesome and often novel lens to alternative music. I’m often left with the feeling like I’m reliving those summer nights before the start of high school. Blending pop punk, alternative, and indie, the Beths create dreamy riffs that are a sure cure to some of the year’s woes.",
    ],
  },
  {
    slug: "reel-e",
    title: "Reel E",
    artist: "Water Damage",
    album: "Reel E",
    year: 2024,
    cover: "reel-e",
    youtube: "4zMh8R5hdiw",
    text: [
      "Definitely not for the faint of heart. Highly compressed and distorted jams sing out for what seem like hours. Water Damage digs into rock that defies recognition, endlessly droning and iterating, leading to fantastic moments of clarity throughout a seemingly bleak landscape.",
    ],
  },
  {
    slug: "mothers-mirror",
    title: "Mother\u2019s Mirror",
    artist: "Frankie and the Witch Fingers",
    album: "Brain Telephone",
    year: 2017,
    cover: "mothers-mirror",
    youtube: "wqM0NHZ__pQ",
    text: [
      "I’m slowly drifting into punk music this year, and Frankie and the Witch Fingers is the perfect band for that. Slightly psychedelic, teeming with garage, krautrock, and punk influences, this track brings you on a journey, leading you from calm and collected to haywire and headbanging.",
    ],
  },
  {
    slug: "every-last-coffee-or-tea",
    title: "Every Last Coffee or Tea",
    artist: "75 Dollar Bill",
    album: "I Was Real",
    year: 2019,
    cover: "every-last-coffee-or-tea",
    youtube: "_YHLrF5rkWQ",
    text: [
      "Droning music found in Africa and the Middle East has always been meditative for me. Their foreign melodic palate and rhythms always transport me somewhere else. Built upon a guitar and the driving force of a plywood crate, 75 Dollar Bill creates a space for movement and meditation, sturdy yet plush.",
    ],
  },
  {
    slug: "love-lagoon",
    title: "Love Lagoon",
    artist: "Dark Dazey",
    album: "Single",
    year: 2026,
    cover: "love-lagoon",
    youtube: "pfCaPDNMsdc",
    text: [
      "From the ever-evolving psychedelic outfit Dark Dazey, we got their second full-length album this year. Their world of effervescent waterfalls and buggy swamps is best consumed out and about in Mother Nature. Butterflies stir in my stomach when this song turns up on shuffle. This is the only band who has enough guts to actually put sounds of crickets in their music. You get the idea.",
    ],
  },
  {
    slug: "theia",
    title: "Theia (Live in Athens \u201925)",
    artist: "King Gizzard & the Lizard Wizard",
    album: "Live in Athens \u201925",
    year: 2025,
    cover: "theia",
    youtube: "4r3Wgsk3C1g",
    text: [
      "What can I say about King Gizz. I had to keep myself to one studio and one live recording or it would get too hard to put anything else on this list. Appearing initially on their album foraying into electronic music, this live acoustic rendition of Theia is a perfect example of why I love this band. They are impactful, imperfect, inventive, and undoubtedly improvisational.",
      "This track seats you in the beginnings of Earth, moving gently through space. Just as you’re cocooned by the stars around you, you jet forward into a nebulous improv jam session, giving us teases of some of their other tracks like “Iron Lung” and “The Land Before Timeland”.",
    ],
  },
  {
    slug: "dirt-dance",
    title: "Dirt Dance",
    artist: "Colin Stetson & Br\u00ecghde Chaimbeul",
    album: "All the Light in the World",
    year: 2026,
    cover: "dirt-dance",
    youtube: "GqZEtqr9jVY",
    text: [
      "Br\u00ecghde Chaimbeul is a Scottish smallpiper redefining how her traditional instrument fits in with the modern music landscape.",
    ],
  },
  {
    slug: "michaels-soliloquy",
    title: "Michael\u2019s Soliloquy",
    artist: "Uranium Club",
    album: "The Cosmo Cleaners",
    year: 2019,
    cover: "michaels-soliloquy",
    youtube: "rHzCjsrUvJA",
    text: [
      "I listened to a decent amount of ska, Green Day, Christian pop punk, and was aware of the questionable swing revival of the ’90s as a kid, so it might be of no surprise that I find the bright and shiny weirdness of post-punk to be a fun listen. Michael’s Soliloquy is an odd walk through a fictitious man’s rambling mind, with a twangy and energy-pumping backing track.",
    ],
  },
  {
    slug: "superheavy-supercritical",
    title: "Superheavy, Supercritical",
    artist: "King Gizzard & the Lizard Wizard",
    album: "Alien Metal",
    year: 2026,
    cover: "superheavy-supercritical",
    youtube: "EEphsHJpH_8",
    text: [
      "As you may know, I spent a considerable amount of my life listening to and DJing dance and electronic music. Right around October of 2023, a switch went off in my mind, and I couldn’t bring myself to listen any longer. Since then, I’ve consumed next to no EDM. But of course King Gizzard can bring me out of retirement.",
      "Made with synthesizers so matted in knobs and wires that you can hardly see how any of it makes sense, this techno trance track is hard-hitting but ethereal, just as the album name would suggest.",
    ],
  },
  {
    slug: "wam",
    title: "W.A.M.",
    artist: "Moreish Idols",
    album: "Float",
    year: 2022,
    cover: "wam",
    youtube: "lkIqmh24VT0",
    text: [
      "Musical guidelines need not apply to this band, as they’ve evolved their sound from post-punk bangers into genre-defying epics. This song packs a punch, giving you hypnotizing guitar riffs and blaring saxophone solos that perfectly meld into a cohesive mash.",
    ],
  },
  {
    slug: "degrees-of-freedom",
    title: "Degrees of Freedom",
    artist: "Mandrake Handshake",
    album: "Single",
    year: 2026,
    cover: "degrees-of-freedom",
    youtube: "73xee197x7I",
    text: [
      "With a name like “Mandrake Handshake”, one would assume that this musical collective dabbles in the psychedelic. And they would be correct. This song is a perfect example of how psychedelia has been refined and polished in the past decade. I never hear this song and am not energized with some kind of building desire to see past our worldly worries.",
      "Ethereal vocals and kraut-y rhythms shake hands with cyclic guitar riffs, leading us down the river and on and on until a final brilliant exaltation.",
    ],
  },
  {
    slug: "encrypted-bounce",
    title: "Encrypted Bounce",
    artist: "Thee Oh Sees",
    album: "Drop",
    year: 2014,
    cover: "encrypted-bounce",
    youtube: "IY4xKDfqBvs",
    text: [
      "I set out on the year trying to figure out John Dwyer and his eclectic, ever-morphing band Osees, and I think it’s changed me into a forever fan. Fueled by car-crashing, neo-kraut percussion, John leads the band on epic experimental jams.",
      "No sound is untouched; he regularly employs a looping machine and many, many effect pedals, handing the listener a crackpipe of a song, expecting you to take a big hit. Frenzied, calculated, expressive, the Osees never disappoint.",
    ],
  },
  {
    slug: "mothersong",
    title: "Mothersong",
    artist: "Leah Senior",
    album: "Single",
    year: 2026,
    cover: "mothersong",
    youtube: "-AajcPC6MrQ",
    text: [
      "Australia might be putting something in the water! The amount of genuinely inventive, genre-bending bands that have come out from down under is honestly baffling. This song is a perfect accompaniment to a fresh fall morning. Leah’s warm and supportive voice is a warm hug on a cold day.",
    ],
  },
  {
    slug: "gods-a-different-sword",
    title: "God\u2019s a Different Sword",
    artist: "Folk Bitch Trio",
    album: "Now Would Be a Good Time",
    year: 2025,
    cover: "gods-a-different-sword",
    youtube: "OEWh73rogcQ",
    text: [
      "Maddie and I saw Folk Bitch Trio opening for the Beths here in Berkeley this year, and they completely won me over by the end of the set. They’ve got no shortage of lush harmony and emotion. This trio wears their heart on their sleeves and relishes in it.",
    ],
  },
  {
    slug: "freudian-slip",
    title: "Freudian Slip",
    artist: "Ulrika Spacek",
    album: "Suggestive Listening",
    year: 2018,
    cover: "freudian-slip",
    youtube: "aUAZedPuhm4",
    text: [
      "This track is a lovely, though peculiar, perturbation of indie rock. Odd rhythmic hits bounce off the walls as guitars offer call and response. A staple in the alternative space, Ulrika Spacek is a wonderfully fun band to listen to.",
    ],
  },
  {
    slug: "the-drums",
    title: "The Drums",
    artist: "SML",
    album: "Spontaneous Music Live",
    year: 2026,
    cover: "the-drums",
    youtube: "YgjwbSHsS70",
    text: [
      "This is the perfect example of how I like my jazz: experimental, energy-laden, and highly improvisational. SML, or “Spontaneous Music Live”, is a five-piece band in which each member comes from a separate musical landscape. They piece together genres like experimental, jazz, punk, and ambient to create something otherworldly.",
      "This song is a journey, and I highly recommend sitting with your eyes closed to take in this marveling, 23-minute exploration.",
    ],
  },
  {
    slug: "prelude-for-all-seekers",
    title: "Prelude for All Seekers",
    artist: "Tigran Hamasyan",
    album: "Manifeste",
    year: 2026,
    cover: "prelude-for-all-seekers",
    youtube: "yXYmBl8zoVs",
    text: [
      "Brain-melting time. This song is what you get from a jazz pianist virtuoso who’s obsessed with his country’s folk traditions and in love with metal from America. It’s energy-rich, and forces you to keep up. Best for highly productive data analysis sessions in the lab.",
    ],
  },
  {
    slug: "the-perilous-rise",
    title: "The Perilous Rise",
    artist: "Doom Gong",
    album: "Megagong",
    year: 2025,
    cover: "the-perilous-rise",
    youtube: "Ghf0FL95EWo",
    text: [
      "Doom Gong has won over the hearts and ears of many over the past year, touring with some of the biggest up-and-coming alternative artists like Amyl and the Sniffers, BADBADNOTGOOD, and many others. Their first three albums are interconnected musically, sharing melodies and phrases between them, like foreshadowing in a mystery novel, without it feeling drab and repeated.",
      "They are undeniable jazz musicians in their own right, and have proven time and time again that they can rock with the best of them.",
    ],
  },
  {
    slug: "love-me",
    title: "Love Me",
    artist: "Dahi & Obongjayar",
    album: "Black Boy",
    year: 2026,
    cover: "love-me",
    youtube: "kES7AwNlPGQ",
    apple: "https://music.apple.com/us/album/love-me/6784796069?i=6784796400",
    text: [
      "I have to recommend Dahi, as he is a fellow UC Santa Cruz alumnus and an absolute force at producing hip-hop. A mainstay as Kendrick Lamar\u2019s right-hand man for boundary-pushing production, Dahi embarks on a solo mission blending world music with rap, giving a stage for lesser-known artists to flourish. His debut album \u201cBlack Boy\u201d is a start-to-finish tour de force.",
    ],
  },
  {
    slug: "wax-and-wane",
    title: "Wax and Wane",
    artist: "Dorothy Ashby",
    album: "The Rub\u00e1iy\u00e1t of Dorothy Ashby",
    year: 1970,
    cover: "wax-and-wane",
    youtube: "H_e93fKkQGc",
    apple: "https://music.apple.com/us/album/wax-and-wane/1497564253?i=1497564273",
    text: [
      "I have been looking for this song since I first heard it in a DJ set by Diplo titled \u201cgot stoned and mixed really old records for half an hour\u201d. Even if it\u2019s been eluding me for years, the beauty still rings true, with angelic harp and flute leads riding on top of an energetic percussion section.",
    ],
  },
];
