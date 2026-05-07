export interface Song {
  id: string;
  title: string;
  album: string;
  year: number;
  lyrics: string;
}

// Lyrics are short identifiable snippets — update/expand as needed
export const songs: Song[] = [
  // === BANG (2011) ===
  {
    id: "bang-bang",
    title: "Bang",
    album: "Bang",
    year: 2011,
    lyrics: "Bang bang bang bang\nSosa man, GBE we don't play no games\nThese niggas know my name",
  },
  {
    id: "bang-kountry-shit",
    title: "Kountry Shit",
    album: "Bang",
    year: 2011,
    lyrics: "That's that kountry shit\nWe pull up and them boys scatter\nGBE, three hundred, it don't matter",
  },
  {
    id: "bang-3hunna",
    title: "3Hunna",
    album: "Bang",
    year: 2011,
    lyrics: "Three hundred, three hundred, three hundred\nThree hundred, three hundred, three hundred\nGBE riding through the city with my dawgs",
  },
  {
    id: "bang-riding-around",
    title: "Riding Around",
    album: "Bang",
    year: 2011,
    lyrics: "Riding around the city with my homies\nRiding around, don't give a fuck\nFredo, Sosa, GBE",
  },
  {
    id: "bang-glory-road",
    title: "Glory Road",
    album: "Bang",
    year: 2011,
    lyrics: "Glory road, glory road\nWalking down that glory road\nGBE we on the glory road",
  },

  // === FINALLY RICH (2012) ===
  {
    id: "fr-i-dont-like",
    title: "I Don't Like",
    album: "Finally Rich",
    year: 2012,
    lyrics: "That's that shit I don't like\nA sneak dissin' nigga, that's some shit I don't like\nA disrespectful nigga, that's some shit I don't like",
  },
  {
    id: "fr-love-sosa",
    title: "Love Sosa",
    album: "Finally Rich",
    year: 2012,
    lyrics: "Opp opps, opp opps, Sosa man, Sosa man\nThese little niggas actin' up\nPut them in a coffin, man",
  },
  {
    id: "fr-hate-bein-sober",
    title: "Hate Bein' Sober",
    album: "Finally Rich",
    year: 2012,
    lyrics: "I hate bein' sober, I hate bein' sober\nCan't stand bein' sober\nGot the whole world spinning, I stay lifted",
  },
  {
    id: "fr-diamonds",
    title: "Diamonds",
    album: "Finally Rich",
    year: 2012,
    lyrics: "Diamonds on my neck, diamonds on my wrist\nThese diamonds on my fingers, I can't ball my fist\nI'm icy, yeah, dripping diamonds",
  },
  {
    id: "fr-hallelujah",
    title: "Hallelujah",
    album: "Finally Rich",
    year: 2012,
    lyrics: "Hallelujah, hallelujah\nPraise God for all this money\nGBE we finally rich, hallelujah",
  },
  {
    id: "fr-kay-kay",
    title: "Kay Kay",
    album: "Finally Rich",
    year: 2012,
    lyrics: "Kay Kay, Kay Kay\nShe bad, she my Kay Kay\nEverybody know about my Kay Kay",
  },
  {
    id: "fr-hold-it-down",
    title: "Hold It Down",
    album: "Finally Rich",
    year: 2012,
    lyrics: "Hold it down for the gang\nGBE we always hold it down\nThree hundred, gon' hold it down",
  },
  {
    id: "fr-citgo",
    title: "Citgo",
    album: "Finally Rich",
    year: 2012,
    lyrics: "Citgo, pull up to the Citgo\nSosa man I'm posted at the Citgo\nWith the gang, we at the Citgo",
  },
  {
    id: "fr-ballin",
    title: "Ballin'",
    album: "Finally Rich",
    year: 2012,
    lyrics: "Ballin', I be ballin'\nMoney keep on callin'\nFinally rich, I stay ballin'",
  },
  {
    id: "fr-caught-lackin",
    title: "Caught Lackin'",
    album: "Finally Rich",
    year: 2012,
    lyrics: "You got caught lackin'\nSlippin', caught lackin'\nGBE don't get caught lackin'",
  },

  // === BACK FROM THE DEAD (2012) ===
  {
    id: "bftd-aye",
    title: "Aye",
    album: "Back from the Dead",
    year: 2012,
    lyrics: "Aye, aye, aye, aye\nSosa back from the dead, aye\nGBE gang, say aye",
  },
  {
    id: "bftd-kelly-price",
    title: "Kelly Price",
    album: "Back from the Dead",
    year: 2012,
    lyrics: "Kelly Price, that's my bitch\nShe bad yeah, Kelly Price\nShe fine as hell, she Kelly Price",
  },
  {
    id: "bftd-alright",
    title: "Alright",
    album: "Back from the Dead",
    year: 2012,
    lyrics: "Alright, alright, alright\nEverything gon' be alright\nGBE we gon' be alright",
  },
  {
    id: "bftd-got-dem-bands",
    title: "Got Dem Bands",
    album: "Back from the Dead",
    year: 2012,
    lyrics: "Got dem bands, got dem bands\nFlexin' with them rubber bands\nGBE stay got dem bands",
  },
  {
    id: "bftd-go-to-war",
    title: "Go to War",
    album: "Back from the Dead",
    year: 2012,
    lyrics: "Go to war, GBE go to war\nWe don't back down, we go to war\nSosa man, we go to war",
  },

  // === BANG 2 (2012) ===
  {
    id: "b2-fool",
    title: "Fool",
    album: "Bang 2",
    year: 2012,
    lyrics: "Fool, fool, fool\nThese niggas be acting like fools\nGBE we don't play with fools",
  },
  {
    id: "b2-need-that-money",
    title: "Need That Money",
    album: "Bang 2",
    year: 2012,
    lyrics: "Need that money, need that money\nGBE we all need that money\nGet that money, get that money",
  },
  {
    id: "b2-laughin-to-the-bank",
    title: "Laughin' to the Bank",
    album: "Bang 2",
    year: 2012,
    lyrics: "Laughin' to the bank, ha ha\nAll these haters make me laugh\nAll the way to the bank",
  },
  {
    id: "b2-batman",
    title: "Batman",
    album: "Bang 2",
    year: 2012,
    lyrics: "Batman, I'm Batman\nGBE we all Batman\nSosa man, I'm Batman",
  },

  // === BACK FROM THE DEAD 2 (2014) ===
  {
    id: "bftd2-faneto",
    title: "Faneto",
    album: "Back from the Dead 2",
    year: 2014,
    lyrics: "Faneto, faneto, Faneto\nThey gon' make me hurt somebody\nFaneto, faneto",
  },
  {
    id: "bftd2-where-da-bops-at",
    title: "Where Da Bops At",
    album: "Back from the Dead 2",
    year: 2014,
    lyrics: "Where da bops at, where da bops at\nGBE need to know where da bops at\nPull up, where da bops at",
  },
  {
    id: "bftd2-shootem",
    title: "Shoot 'Em",
    album: "Back from the Dead 2",
    year: 2014,
    lyrics: "Shoot 'em, shoot 'em up\nGBE we gon' shoot 'em up\nDon't play with us, we'll shoot 'em",
  },
  {
    id: "bftd2-love-no-thotties",
    title: "Love No Thotties",
    album: "Back from the Dead 2",
    year: 2014,
    lyrics: "I love no thotties, love no thotties\nGBE we love no thotties\nSosa man, love no thotties",
  },

  // === SORRY 4 THE WEIGHT (2015) ===
  {
    id: "s4tw-superstar",
    title: "Superstar",
    album: "Sorry 4 the Weight",
    year: 2015,
    lyrics: "I'm a superstar, yeah I'm a star\nRiding in a foreign car\nGBE, we the superstars",
  },
  {
    id: "s4tw-rider",
    title: "Rider",
    album: "Sorry 4 the Weight",
    year: 2015,
    lyrics: "Rider, rider, I'm a rider\nGBE we all riders\nSosa man, we all riders",
  },
  {
    id: "s4tw-sosa-chamberlain",
    title: "Sosa Chamberlain",
    album: "Sorry 4 the Weight",
    year: 2015,
    lyrics: "Sosa Chamberlain, yeah\nI'm balling like I'm Chamberlain\nSosa gang, Chamberlain",
  },

  // === ALMIGHTY SO (2017) ===
  {
    id: "as-superheroes",
    title: "Superheroes",
    album: "Almighty So",
    year: 2017,
    lyrics: "We the superheroes, we the superheroes\nGBE we don't fold\nWe the superheroes, come and save the world",
  },
  {
    id: "as-splash",
    title: "Splash",
    album: "Almighty So",
    year: 2017,
    lyrics: "Splash, splash, splash\nMoney keep making me splash\nSosa man, make it splash",
  },
  {
    id: "as-earned-it",
    title: "Earned It",
    album: "Almighty So",
    year: 2017,
    lyrics: "I earned it, yeah I earned this shit\nGBE we didn't steal it\nAll this money, I earned it",
  },
  {
    id: "as-kobe",
    title: "Kobe",
    album: "Almighty So",
    year: 2017,
    lyrics: "Kobe, Kobe, Kobe\nI'm balling like I'm Kobe\nShooting like I'm Kobe, Kobe",
  },
  {
    id: "as-bust-my-shit",
    title: "Bust My Shit",
    album: "Almighty So",
    year: 2017,
    lyrics: "Bust my shit, bust my shit\nGBE we bust our shit\nSosa man, bust my shit",
  },

  // === TWO ZERO ONE SEVEN (2017) ===
  {
    id: "tzos-glock-in-my-rarri",
    title: "Glock In My Rarri",
    album: "Two Zero One Seven",
    year: 2017,
    lyrics: "Glock in my Rarri, Rarri, Rarri\nPull up on your block and we starting shit\nGlock in my Rarri",
  },
  {
    id: "tzos-blew-my-mind",
    title: "Blew My Mind",
    album: "Two Zero One Seven",
    year: 2017,
    lyrics: "You blew my mind, blew my mind\nGirl you really blew my mind\nSosa man, you blew my mind",
  },
  {
    id: "tzos-rich-kids",
    title: "Rich Kids",
    album: "Two Zero One Seven",
    year: 2017,
    lyrics: "Rich kids, rich kids\nGBE we rich kids\nSosa man, we all rich kids",
  },

  // === DEDICATION (2017) ===
  {
    id: "ded-hate-it-here",
    title: "Hate It Here",
    album: "Dedication",
    year: 2017,
    lyrics: "I hate it here, I hate it here\nNobody understand the feelings I feel\nI hate it here",
  },
  {
    id: "ded-selfish",
    title: "Selfish",
    album: "Dedication",
    year: 2017,
    lyrics: "I'm selfish, so selfish\nAll about me and my gang\nSelfish, I'm so selfish",
  },
  {
    id: "ded-long-way",
    title: "Long Way",
    album: "Dedication",
    year: 2017,
    lyrics: "Long way from where we started\nGBE we came a long way\nSosa man, long way",
  },

  // === THOT BREAKER (2018) ===
  {
    id: "tb-mad-maxx",
    title: "Mad Maxx",
    album: "Thot Breaker",
    year: 2018,
    lyrics: "Mad Maxx, Mad Maxx\nI'm going Mad Maxx on 'em\nGBE we Mad Maxx",
  },
  {
    id: "tb-testimony",
    title: "Testimony",
    album: "Thot Breaker",
    year: 2018,
    lyrics: "This my testimony\nGBE we got the testimony\nSosa man, testimony",
  },
  {
    id: "tb-yes",
    title: "Yes",
    album: "Thot Breaker",
    year: 2018,
    lyrics: "Yes, yes, yes\nShe said yes, yeah yes\nGBE she said yes",
  },

  // === THE LEANING WORLD (2018) ===
  {
    id: "tlw-hunned",
    title: "Hunned",
    album: "The Leaning World",
    year: 2018,
    lyrics: "Hunned, hunned, hunned\nGot hundreds on me, hunned\nGBE we stay hunned",
  },
  {
    id: "tlw-sauce",
    title: "Sauce",
    album: "The Leaning World",
    year: 2018,
    lyrics: "Sauce, I got the sauce\nSosa man, I got the sauce\nGBE we got the sauce",
  },
  {
    id: "tlw-open-it-up",
    title: "Open It Up",
    album: "The Leaning World",
    year: 2018,
    lyrics: "Open it up, open it up\nGBE we open it up\nSosa man, open it up",
  },

  // === MANSION MUSICK (2019) ===
  {
    id: "mm-what-i-do",
    title: "What I Do",
    album: "Mansion Musick",
    year: 2019,
    lyrics: "That's what I do, that's what I do\nGBE you know what we do\nSosa man, that's what I do",
  },
  {
    id: "mm-pimpin",
    title: "Pimpin'",
    album: "Mansion Musick",
    year: 2019,
    lyrics: "Pimpin', I been pimpin'\nGBE we been pimpin'\nSosa man, been pimpin'",
  },
  {
    id: "mm-supreme-bape",
    title: "Supreme Bape",
    album: "Mansion Musick",
    year: 2019,
    lyrics: "Supreme Bape, Supreme Bape\nDripped out in Supreme Bape\nGBE we rock Supreme Bape",
  },

  // === ALMIGHTY SO 2 (2023) ===
  {
    id: "as2-behold",
    title: "Behold",
    album: "Almighty So 2",
    year: 2023,
    lyrics: "Behold, behold, behold\nGBE almighty, behold\nSosa man, behold",
  },
  {
    id: "as2-cap-or-no-cap",
    title: "Cap or No Cap",
    album: "Almighty So 2",
    year: 2023,
    lyrics: "Cap or no cap, that's cap or no cap\nGBE don't cap, no cap\nSosa man, no cap",
  },
  {
    id: "as2-outstanding",
    title: "Outstanding",
    album: "Almighty So 2",
    year: 2023,
    lyrics: "Outstanding, I'm outstanding\nGBE we outstanding\nSosa man, outstanding",
  },
];

export function getAlbums(): { name: string; year: number }[] {
  const seen = new Set<string>();
  return songs
    .filter((s) => {
      if (seen.has(s.album)) return false;
      seen.add(s.album);
      return true;
    })
    .map((s) => ({ name: s.album, year: s.year }))
    .sort((a, b) => a.year - b.year);
}

export function getSongsByAlbum(album: string): Song[] {
  return songs.filter((s) => s.album === album).sort((a, b) => a.title.localeCompare(b.title));
}
