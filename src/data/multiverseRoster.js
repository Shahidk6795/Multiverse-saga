export const UNIVERSES = [
  { id: 'marvel', name: 'Marvel', tagline: 'Gods, soldiers and one very talkative mercenary.', accent: '#e62429' },
  { id: 'dc', name: 'DC', tagline: 'Myths in the daylight, and what waits in the dark.', accent: '#1d6ef2' },
  { id: 'boys', name: 'The Boys', tagline: 'Fame, Compound V and the people cleaning up after both.', accent: '#d62839' },
  { id: 'invincible', name: 'Invincible', tagline: 'Growing up hurts more when you can fly.', accent: '#f5c518' },
];

export const MEMORIALS = [
  { name: 'Stan Lee', years: '1922 — 2018', role: 'Co-Creator — Marvel Universe', quote: 'Excelsior!', source: 'His sign-off' },
  { name: 'Chadwick Boseman', years: '1976 — 2020', role: "King T'Challa / Black Panther", quote: 'In my culture, death is not the end.', source: "As T'Challa" },
  { name: 'Heath Ledger', years: '1979 — 2008', role: 'The Joker — The Dark Knight', quote: 'Why so serious?', source: 'As the Joker' },
  { name: 'Christopher Reeve', years: '1952 — 2004', role: 'Clark Kent / Superman', quote: "Once you choose hope, anything's possible.", source: 'Attributed to Christopher Reeve' },
  { name: 'Kevin Conroy', years: '1955 — 2022', role: 'The Voice of Batman', quote: 'I am vengeance. I am the night. I am Batman.', source: 'As Batman' },
  { name: 'Ray Stevenson', years: '1964 — 2023', role: 'Volstagg & Frank Castle', quote: null, source: 'A warrior of Asgard, remembered.' },
];

const look = (id, actor, era, suit, accent, dialogues, whoTheyAre) => ({ id, actor, era, suit, accent, dialogues, whoTheyAre });

const hero = (slug, name, alias, universe, leftWord, rightWord, role, affiliation, tmdbMovieId, variants, liveVariant = variants[0].id) => ({
  slug, name, alias, universe, universeLabel: UNIVERSES.find((item) => item.id === universe).name,
  leftWord, rightWord, accent: variants[0].accent, role, affiliation, tmdbMovieId, variants, liveVariant,
  bgVideo: '/videos/' + slug + '.mp4',
});

const ENTRIES = [
  hero('deadpool', 'Deadpool', 'Wade Wilson', 'marvel', 'DEAD', 'POOL', 'Mercenary', 'X-Force', 293660, [
    look('classic', 'Ryan Reynolds', 'Deadpool films (2016–2024)', 'Red Katana Suit', '#d92d2a',
      ['Maximum effort.', "I'm touching myself tonight.", "You're probably thinking, 'My boyfriend said this was a superhero movie'..."],
      "Oh good, you opened the file. I'm a mercenary with a healing factor and no volume control. I do the right thing eventually, loudly, and usually after snacks."),
  ]),
  hero('iron-man', 'Iron Man', 'Tony Stark', 'marvel', 'IRON', 'MAN', 'Inventor', 'Avengers, Stark Industries', 1726, [
    look('mk3', 'Robert Downey Jr.', 'Iron Man (2008)', 'Mark III — Hot-Rod Red & Gold', '#e0a82e',
      ['I am Iron Man.', 'Sometimes you gotta run before you can walk.', 'Genius, billionaire, playboy, philanthropist.'],
      "Built the first one in a cave, with scraps. This one has paint. I'm done letting other people decide what my inventions are for."),
    look('mk85', 'Robert Downey Jr.', 'Avengers: Endgame (2019)', 'Mark LXXXV — Endgame Nanotech', '#e5484d',
      ['And I am Iron Man.', 'I love you three thousand.', 'Part of the journey is the end.'],
      "I have a kid, a lake house and every reason to stay out of it. But I know how to fix this, and I can't un-know it. So suit up."),
  ]),
  hero('spider-man', 'Spider-Man', 'Peter Parker', 'marvel', 'SPIDER', 'MAN', 'Neighbourhood hero', 'Queens, New York', 315635, [
    look('tobey', 'Tobey Maguire', 'Raimi Trilogy (2002–2007)', 'Classic Webbed Suit', '#e62429',
      ['With great power comes great responsibility.', 'I missed the part where that’s my problem.', 'Pizza time.'],
      "I deliver pizza, I miss class and I let people down more than I'd like. My uncle left me one rule. I'm still trying to live up to it."),
    look('andrew', 'Andrew Garfield', 'The Amazing Spider-Man (2012–2014)', 'TASM2 Raised-Web Suit', '#ef4444',
      ["You've found my weakness! It's small knives!", 'But those are the best kind.', 'I love you guys.'],
      "I talk when I'm nervous, and I'm nervous a lot. I've lost someone I couldn't catch. So now I really, really don't miss."),
    look('tom', 'Tom Holland', 'MCU (2016–Present)', 'Stark Nanotech / Final Swing Suit', '#2563eb',
      ["Mr. Stark, I don't feel so good.", "I'm just your friendly neighborhood Spider-Man.", 'Activate Instant Kill!'],
      "Okay, so I started out wanting to be an Avenger. Turns out the neighbourhood was the important part. Even if nobody remembers my name, somebody still needs help."),
  ], 'tom'),
  hero('thor', 'Thor', 'Thor Odinson', 'marvel', 'THOR', 'ODINSON', 'God of Thunder', 'Avengers, Asgard', 284053, [
    look('asgard', 'Chris Hemsworth', 'MCU (2011–Present)', 'Asgardian Battle Armour', '#4c8dff',
      ['Bring me Thanos!', "He's adopted.", 'Another!', "I'm still worthy."],
      "I have lost a hammer, an eye, a home and more family than a man should. Yet the thunder still answers when I call. So I shall keep calling."),
  ]),
  hero('captain-america', 'Captain America', 'Steve Rogers', 'marvel', 'CAPTAIN', 'AMERICA', 'First Avenger', 'Avengers', 1771, [
    look('stealth', 'Chris Evans', 'MCU (2011–2019)', 'Star-Spangled Field Suit', '#3b6fd4',
      ['I can do this all day.', 'Avengers, assemble.', 'Language!', 'On your left.'],
      "I slept through seventy years and woke up with a list of things to catch up on. Some of it's better. The part where you stand up to bullies hasn't changed."),
  ]),
  hero('wolverine', 'Wolverine', 'Logan', 'marvel', 'WOLVER', 'INE', 'Survivor', 'X-Men', 263115, [
    look('logan', 'Hugh Jackman', 'X-Men films (2000–2024)', 'Leathers & Flannel', '#f2c230',
      ["I'm the best there is at what I do.", 'So this is what it feels like.', "Don't be what they made you."],
      "You want my life story, bub? Most of it got cut out of my head. What's left ain't for reading."),
  ]),
  hero('black-panther', 'Black Panther', "T'Challa", 'marvel', 'BLACK', 'PANTHER', 'King of Wakanda', 'Wakanda, Avengers', 284054, [
    look('habit', 'Chadwick Boseman', 'MCU (2016–2019)', 'Vibranium Panther Habit', '#9d6bff',
      ['Wakanda forever!', 'I never freeze.', 'In my culture, death is not the end.'],
      "A king is measured by what he refuses to hide from. My father kept his secrets to protect us. I will protect us by opening the door."),
  ]),
  hero('doctor-strange', 'Doctor Strange', 'Stephen Strange', 'marvel', 'DOCTOR', 'STRANGE', 'Sorcerer', 'Masters of the Mystic Arts', 284052, [
    look('cloak', 'Benedict Cumberbatch', 'MCU (2016–Present)', 'Sanctum Robes & Cloak', '#ff7a2f',
      ["Dormammu, I've come to bargain.", "We're in the endgame now.", 'I went forward in time.'],
      "I used to believe that skill was control. Then my hands failed and the universe turned out to be considerably larger than my résumé. It's Doctor, by the way."),
  ]),
  hero('scarlet-witch', 'Scarlet Witch', 'Wanda Maximoff', 'marvel', 'SCARLET', 'WITCH', 'Chaos wielder', 'Formerly Avengers', 453395, [
    look('crown', 'Elizabeth Olsen', 'MCU (2015–2022)', 'Crimson Crown Regalia', '#e0214e',
      ['You took everything from me.', "I can't feel you.", "That doesn't seem fair."],
      "Everyone keeps telling me what I should let go of. None of them had to hold it. I built one quiet life, and I would like to know why that was too much to ask."),
  ]),
  hero('loki', 'Loki', 'Loki Laufeyson', 'marvel', 'LOKI', 'LAUFEYSON', 'God of Mischief', 'Asgard, TVA', 10195, [
    look('mischief', 'Tom Hiddleston', 'MCU (2011–2023)', 'Horned Regalia', '#3fae6a',
      ['I am burdened with glorious purpose.', 'Kneel.', 'I am Loki, of Asgard.', 'For you. For all of us.'],
      "Do sit. I have been a prince, a prisoner and a rather good villain, and I assure you each was someone else's fault. Mostly."),
  ]),
  hero('batman', 'Batman', 'Bruce Wayne', 'dc', 'BAT', 'MAN', 'Detective', 'Justice League', 414906, [
    look('bale', 'Christian Bale', 'The Dark Knight Trilogy (2005–2012)', 'Tactical Kevlar Batsuit', '#d9b43b',
      ["It's not who I am underneath, but what I do that defines me.", "I'm Batman.", 'Swear to me!'],
      "Fear is a tool, and I learned to use it before it used me. Gotham doesn't need a man in a mask forever. It needs to believe it can be saved."),
    look('pattinson', 'Robert Pattinson', 'The Batman (2022)', 'Drifter Prototype Armor', '#c2410c',
      ["I'm vengeance.", "They think I'm hiding in the shadows. But I am the shadows.", "It's not just a signal; it's a warning."],
      "Two years of nights have turned me into something I don't fully recognise. I thought fear was enough. This city needs something better from me."),
    look('affleck', 'Ben Affleck', 'DCEU (2016–2023)', 'BvS Heavy Cowl Suit', '#94a3b8',
      ['Tell me, do you bleed?', 'You will.', "I'm rich."],
      "Twenty years in Gotham teaches you how many good people stay that way. I got angry, and then I got careless. I'm trying to make it right."),
    look('keaton', 'Michael Keaton', 'Batman (1989–1992)', 'Classic Sculpted Suit', '#eab308',
      ["I'm Batman.", "You wanna get nuts? Let's get nuts.", "It's not exactly a normal world, is it?"],
      "I don't say much at parties, including my own. The work happens after. Somebody has to answer when the light goes up."),
  ], 'pattinson'),
  hero('superman', 'Superman', 'Clark Kent', 'dc', 'SUPER', 'MAN', 'Protector', 'Justice League, Daily Planet', 49521, [
    look('cavill', 'Henry Cavill', 'Man of Steel (2013–2022)', 'Kryptonian Chainmail', '#2f6fd6',
      ["It's not an S. On my world it means hope.", "I grew up in Kansas, General.", 'You think you can threaten my mother?!'],
      "I spent years hiding because my father wasn't sure the world was ready. I'm still not sure it is. I chose it anyway."),
    look('reeve', 'Christopher Reeve', 'Superman (1978–1987)', 'Classic Kryptonian Suit', '#2f7bff',
      ["Easy, miss. I've got you.", "I'm here to fight for truth, and justice, and the American way.", "Statistically speaking, it's still the safest way to travel."],
      "I came from very far away and was raised very close to the ground. I wear the glasses, mind my manners and help where I can. It's really that simple."),
    look('corenswet', 'David Corenswet', 'Superman (DCU, 2025)', 'Kingdom Come Crest Suit', '#3b82f6',
      ['Maybe that’s the real punk rock.', "I'm as human as anyone.", "Your choices, your actions, that's what makes you who you are."],
      "I get things wrong, and then I get up and try again. People think kindness is the easy option. It isn't, and I'm sticking with it."),
  ]),
  hero('wonder-woman', 'Wonder Woman', 'Diana Prince', 'dc', 'WONDER', 'WOMAN', 'Amazon warrior', 'Themyscira, Justice League', 297762, [
    look('amazon', 'Gal Gadot', 'DCEU (2016–2023)', 'Themysciran Armour', '#d9473f',
      ['I believe in love.', "It's about what you believe.", 'I will fight for those who cannot fight for themselves.'],
      "I came to your world expecting one enemy to defeat. I found people who are cruel and kind in the same hour. I stayed for them."),
  ]),
  hero('the-flash', 'The Flash', 'Barry Allen', 'dc', 'THE', 'FLASH', 'Speedster', 'Justice League, Team Flash', 298618, [
    look('ezra', 'Ezra Miller', 'DCEU (2016–2023)', 'Armoured Speed Suit', '#ff4b33',
      ['I need friends.', "I'm Barry.", 'What are your superpowers again?'],
      "Hi, sorry, I'm late, which I know is weird given the whole speed thing. I can outrun a bullet. Small talk is where I really struggle."),
    look('gustin', 'Grant Gustin', 'The Flash, CW (2014–2023)', 'Central City Suit', '#dc2626',
      ['My name is Barry Allen, and I am the fastest man alive.', 'To the outside world, I am an ordinary forensic scientist.', 'I am the Flash.'],
      "Lightning gave me speed, but the people in that lab gave me a reason to use it. I make mistakes, sometimes with the whole timeline. I keep running toward home."),
  ]),
  hero('joker', 'Joker', 'Unknown', 'dc', 'THE', 'JOKER', 'Agent of chaos', 'Arkham Asylum', 155, [
    look('ledger', 'Heath Ledger', 'The Dark Knight (2008)', 'Purple Tailor Coat', '#7ac142',
      ['Why so serious?', "Let's put a smile on that face.", 'Introduce a little anarchy.', 'Here we go.'],
      "Do I look like a guy with a plan? You people love your plans. I just like to see what happens when one of them breaks."),
    look('phoenix', 'Joaquin Phoenix', 'Joker (2019–2024)', 'Crimson Three-Piece Suit', '#e11d48',
      ['I used to think my life was a tragedy, but now I realize it’s a comedy.', 'Is it just me, or is it getting crazier out there?', 'You get what you deserve!'],
      "I wanted to make people laugh. Nobody was listening, so I kept getting quieter. Then one night they all looked."),
    look('nicholson', 'Jack Nicholson', 'Batman (1989)', 'Classic Mobster Suit', '#a855f7',
      ['Ever dance with the devil in the pale moonlight?', "Wait'll they get a load of me.", 'Where does he get those wonderful toys?'],
      "I was a businessman with a temper. Now I'm an artist with a much bigger audience. Smile, it's an opening night."),
  ]),
  hero('aquaman', 'Aquaman', 'Arthur Curry', 'dc', 'AQUA', 'MAN', 'King of Atlantis', 'Atlantis, Justice League', 297802, [
    look('king', 'Jason Momoa', 'DCEU (2016–2023)', 'Golden Atlantean Scale Armour', '#1fb6a6',
      ['My man!', 'Permission to come aboard?', 'I dig it.'],
      "Half surface, half sea, and both sides have opinions. I'd rather be on a dock with a drink. Somebody's gotta wear the crown though, so here we are."),
  ]),
  hero('homelander', 'Homelander', 'John', 'boys', 'HOME', 'LANDER', 'Leader of The Seven', 'Vought International', null, [
    look('seven', 'Antony Starr', 'The Boys (2019–2026)', 'Star-Spangled Cape Suit', '#d62839',
      ["I'm the Homelander, and I can do whatever the fuck I want.", "I'm not just like the rest of you. I'm stronger. I'm smarter. I'm better. I am better!", "You guys are the real heroes.", "I'll laser every fucking one of you!", "You do love me, don't you? Smile when you answer. I can hear your heart."],
      "I give and I give, and all I ask is that you're grateful. You are grateful, aren't you? Go on. Show me the big smile."),
  ]),
  hero('billy-butcher', 'Billy Butcher', 'William Butcher', 'boys', 'BILLY', 'BUTCHER', 'Ringleader', 'The Boys', null, [
    look('coat', 'Karl Urban', 'The Boys (2019–2026)', 'Black Trench & Hawaiian Shirt', '#c65d2e',
      ["Fucking diabolical.", "Oi, Hughie. Homelander done killed me wife and took me bloody son.", "Scorched earth.", "With great power comes the absolute certainty that you'll turn into a right cunt.", "Well, well, well, if it ain't the invisible cunt."],
      "You want the warm and fuzzy version? Wrong bloke. Supes make the mess, Vought mops the PR, and I turn up with the crowbar."),
  ]),
  hero('soldier-boy', 'Soldier Boy', 'Ben', 'boys', 'SOLDIER', 'BOY', 'Original supe', 'Payback', null, [
    look('payback', 'Jensen Ackles', 'The Boys (2022–2026)', 'Payback Combat Suit', '#8a9a3b',
      ["You're a fucking disappointment.", "I'm not going back in that fucking box!", "No one's the new me, pal.", "You made those words up. Gargle my ballsack."],
      "I was America's favourite son before your parents were born. Then I blink and it's all salads and hurt feelings. Somebody get me a real drink."),
  ]),
  hero('starlight', 'Starlight', 'Annie January', 'boys', 'STAR', 'LIGHT', 'Light bearer', 'The Boys, formerly The Seven', null, [
    look('annie', 'Erin Moriarty', 'The Boys (2019–2026)', 'White & Gold Hero Suit', '#f4c542',
      ["I'm not Barbie. I'm not a symbol. I'm me.", "You're a monster, and everybody's gonna know it.", "That's not saving you. That's just being there.", "Turn around and walk away."],
      "I practised being the girl on the poster for most of my life. Turns out she doesn't get a say in anything. I'd rather be the one who does."),
  ]),
  hero('a-train', 'A-Train', 'Reggie Franklin', 'boys', 'A', 'TRAIN', 'Speedster', 'The Seven', null, [
    look('train', 'Jessie T. Usher', 'The Boys (2019–2026)', 'Blue Racing Suit', '#2e8fff',
      ["Can't stop the A-Train, baby!", "You know what they call the second fastest man alive? Nothing, man.", "I can't do this shit, man.", "Hughie... you killed the only woman I ever loved."],
      "I've got the sponsors, the jersey and a heart that keeps complaining. Slow down and somebody takes your spot. So I keep running and worry about the rest later."),
  ]),
  hero('omni-man', 'Omni-Man', 'Nolan Grayson', 'invincible', 'OMNI', 'MAN', 'Viltrumite', 'Viltrum Empire', null, [
    look('viltrum', 'J.K. Simmons (voice)', 'Invincible (2021–Present)', 'White & Red Cape Suit', '#e2483d',
      ['Think, Mark! Think!', 'What will you have after five hundred years?!', 'Look what they need to mimic a fraction of our power.'],
      "You measure a life in decades and call it long. I have watched centuries go by as you watch seasons. That should have made leaving easy."),
  ]),
  hero('invincible', 'Invincible', 'Mark Grayson', 'invincible', 'INVIN', 'CIBLE', 'Half-Viltrumite', 'Guardians of the Globe', null, [
    look('yellow', 'Steven Yeun (voice)', 'Invincible (2021–Present)', 'Yellow & Blue Suit', '#f5c518',
      ['You, Dad. I’d still have you.', "I'm not like you.", "I'm Invincible."],
      "So I wanted powers my whole life, and nobody mentioned the part where everything breaks. I get hit, I get up, I'm late for class. I'm still not him."),
  ]),
  hero('atom-eve', 'Atom Eve', 'Samantha Eve Wilkins', 'invincible', 'ATOM', 'EVE', 'Matter manipulator', 'Teen Team, Guardians of the Globe', null, [
    look('pink', 'Gillian Jacobs (voice)', 'Invincible (2021–Present)', 'Pink Energy Suit', '#f06aa8',
      ['I can rebuild almost anything. People are harder.', "Saving the day isn't the same as fixing it.", 'I want to do some good that stays done.'],
      "I can rearrange matter, which sounds like it should solve everything. It doesn't fix a bad home or a team that lies to each other. So I pick the people I can actually help, and I build them something real."),
  ]),
  hero('rex-splode', 'Rex Splode', 'Rex Sloan', 'invincible', 'REX', 'SPLODE', 'Charged-object bruiser', 'Teen Team, Guardians of the Globe', null, [
    look('charge', 'Jason Mantzoukas (voice)', 'Invincible (2021–Present)', 'Orange Combat Suit', '#ff8a1f',
      ["Couldn't have won that fight without you. Oh! Except we did.", 'Wow, thanks, Dad.', 'Unbelievably awesome.'],
      "I charge things up and they go boom, which is the coolest power on the team, don't argue. Yeah, I've been a jerk, and people have the receipts. When it gets ugly I'm still the guy who runs at it."),
  ]),
];

export const ROSTER = ENTRIES.map((entry, i) => ({ index: String(i + 1).padStart(2, '0'), ...entry }));

export const getHero = (slug) => ROSTER.find((entry) => entry.slug === slug);

export const castBadge = (entry) => {
  const actors = new Set(entry.variants.map((item) => item.actor)).size;
  if (actors > 1) return `${actors} actors`;
  return entry.variants.length > 1 ? `${entry.variants.length} suits` : null;
};

const BOYS_CAST = {
  homelander: /homelander/i,
  'billy-butcher': /butcher/i,
  'soldier-boy': /soldier boy/i,
  starlight: /starlight|annie january/i,
  'a-train': /a-train/i,
};

const getJson = async (url, signal) => {
  const response = await fetch(url, { signal });
  if (!response.ok) throw new Error(`Request failed with ${response.status}`);
  return response.json();
};

const fetchBoysPortraits = async (signal) => {
  const cast = await getJson('https://api.tvmaze.com/shows/15299/cast', signal);
  return Object.fromEntries(Object.entries(BOYS_CAST).map(([slug, pattern]) => {
    const match = cast.find((entry) => pattern.test(entry.character?.name || ''));
    const image = match?.character?.image || match?.person?.image;
    return [slug, image?.original || image?.medium || null];
  }).filter(([, url]) => url));
};

const fetchMovieStill = async (entry, key, signal) => {
  const data = await getJson(`https://api.themoviedb.org/3/movie/${entry.tmdbMovieId}/images?api_key=${key}&include_image_language=null,en`, signal);
  const still = data.backdrops?.find((item) => !item.iso_639_1) || data.backdrops?.[0];
  return still ? [entry.slug, `https://image.tmdb.org/t/p/w780${still.file_path}`] : null;
};

export async function fetchLiveActionImages(signal) {
  const key = import.meta.env.VITE_TMDB_KEY;
  const movieJobs = key ? ROSTER.filter((entry) => entry.tmdbMovieId).map((entry) => fetchMovieStill(entry, key, signal)) : [];
  const [boys, ...stills] = await Promise.allSettled([fetchBoysPortraits(signal), ...movieJobs]);
  return {
    ...Object.fromEntries(stills.filter((result) => result.status === 'fulfilled' && result.value).map((result) => result.value)),
    ...(boys.status === 'fulfilled' ? boys.value : {}),
  };
}
