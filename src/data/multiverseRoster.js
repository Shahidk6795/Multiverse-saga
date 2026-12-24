export const UNIVERSES = [
  { id: 'marvel', name: 'Marvel', tagline: 'Gods, soldiers and one very talkative mercenary.', accent: '#e5383b', featuredSlugs: ['deadpool', 'iron-man', 'spider-man', 'wolverine'] },
  { id: 'dc', name: 'DC', tagline: 'Myths in the daylight, and what waits in the dark.', accent: '#2f7bff', featuredSlugs: ['batman', 'superman', 'joker', 'wonder-woman'] },
  { id: 'boys', name: 'The Boys', tagline: 'Fame, Compound V and the people cleaning up after both.', accent: '#d62839', featuredSlugs: ['homelander', 'billy-butcher', 'soldier-boy', 'starlight'] },
  { id: 'invincible', name: 'Invincible', tagline: 'Growing up hurts more when you can fly.', accent: '#f5c518', featuredSlugs: ['omni-man', 'invincible', 'atom-eve', 'rex-splode'] },
];

// Lines written for this archive rather than quoted from a film or show.
const ORIGINAL_LINES = new Set([
  "I'm your hero. I love this country and this country loves me. You do love me, don't you? Smile when you answer. I can hear your heart.",
  "I can rebuild almost anything. People are harder.",
  "Saving the day isn't the same as fixing it.",
  "I want to do some good that stays done.",
]);

export const isOriginalLine = (line) => ORIGINAL_LINES.has(line);

const hero = (slug, name, alias, universe, leftWord, rightWord, accent, role, affiliation, tmdbMovieId, dialogues, whoTheyAre) => ({
  slug, name, alias, universe, universeLabel: UNIVERSES.find((item) => item.id === universe).name,
  leftWord, rightWord, accent, role, affiliation, tmdbMovieId, dialogues, whoTheyAre, bgVideo: '/videos/' + slug + '.mp4',
});

const ENTRIES = [
  hero('deadpool', 'Deadpool', 'Wade Wilson', 'marvel', 'DEAD', 'POOL', '#d92d2a', 'Mercenary', 'X-Force', 293660,
    ['Maximum effort.', "I'm touching myself tonight.", "You're probably thinking, 'My boyfriend said this was a superhero movie'..."],
    "Oh good, you opened the drawer. This is where the serious writing lives, so I'm going to stand in it with my shoes on. Tell the developer I wanted more chimichangas."),
  hero('iron-man', 'Iron Man', 'Tony Stark', 'marvel', 'IRON', 'MAN', '#e0a82e', 'Inventor', 'Avengers, Stark Industries', 1726,
    ['I am Iron Man.', 'Genius, billionaire, playboy, philanthropist.', 'Sometimes you gotta run before you can walk.', 'I love you three thousand.'],
    "Built the first one in a cave, with scraps, while someone timed me. Every suit since has been an argument with the last one. I usually win."),
  hero('spider-man', 'Spider-Man', 'Peter Parker', 'marvel', 'SPIDER', 'MAN', '#e5383b', 'Neighbourhood watch', 'Avengers, sort of', 315635,
    ["Mr. Stark, I don't feel so good.", "I'm just your friendly neighborhood Spider-Man.", 'Pizza time.'],
    "Okay, so I have homework, a curfew and a guy with metal wings. I can handle two of those. Please don't tell May which two."),
  hero('thor', 'Thor', 'Thor Odinson', 'marvel', 'THOR', 'ODINSON', '#4c8dff', 'God of Thunder', 'Avengers, Asgard', 284053,
    ['Bring me Thanos!', "He's adopted.", 'Another!', "I'm still worthy."],
    "I have lost a hammer, an eye, a home and more family than a man should. Yet the thunder still answers when I call. So I shall keep calling."),
  hero('captain-america', 'Captain America', 'Steve Rogers', 'marvel', 'CAPTAIN', 'AMERICA', '#3b6fd4', 'First Avenger', 'Avengers', 1771,
    ['I can do this all day.', 'Avengers, assemble.', 'Language!', 'On your left.'],
    "I slept through seventy years and woke up with a list of things to catch up on. Some of it's better. The part where you stand up to bullies hasn't changed."),
  hero('wolverine', 'Wolverine', 'Logan', 'marvel', 'WOLVER', 'INE', '#f2c230', 'Survivor', 'X-Men', 263115,
    ["I'm the best there is at what I do.", 'So this is what it feels like.', "Don't be what they made you."],
    "You want my life story, bub? Most of it got cut out of my head. What's left ain't for reading."),
  hero('black-panther', 'Black Panther', "T'Challa", 'marvel', 'BLACK', 'PANTHER', '#9d6bff', 'King of Wakanda', 'Wakanda, Avengers', 284054,
    ['Wakanda forever!', 'I never freeze.', 'In my culture, death is not the end.'],
    "A king is measured by what he refuses to hide from. My father kept his secrets to protect us. I will protect us by opening the door."),
  hero('doctor-strange', 'Doctor Strange', 'Stephen Strange', 'marvel', 'DOCTOR', 'STRANGE', '#ff7a2f', 'Sorcerer', 'Masters of the Mystic Arts', 284052,
    ["Dormammu, I've come to bargain.", "We're in the endgame now.", 'I went forward in time.'],
    "I used to believe that skill was control. Then my hands failed and the universe turned out to be considerably larger than my résumé. It's Doctor, by the way."),
  hero('scarlet-witch', 'Scarlet Witch', 'Wanda Maximoff', 'marvel', 'SCARLET', 'WITCH', '#e0214e', 'Chaos wielder', 'Formerly Avengers', 453395,
    ['You took everything from me.', "I can't feel you.", "That doesn't seem fair."],
    "Everyone keeps telling me what I should let go of. None of them had to hold it. I built one quiet life, and I would like to know why that was too much to ask."),
  hero('loki', 'Loki', 'Loki Laufeyson', 'marvel', 'LOKI', 'LAUFEYSON', '#3fae6a', 'God of Mischief', 'Asgard, TVA', 10195,
    ['I am burdened with glorious purpose.', 'Kneel.', 'I am Loki, of Asgard.', 'For you. For all of us.'],
    "Do sit. I have been a prince, a prisoner and a rather good villain, and I assure you each was someone else's fault. Mostly."),
  hero('batman', 'Batman', 'Bruce Wayne', 'dc', 'BAT', 'MAN', '#d9b43b', 'Detective', 'Justice League', 414906,
    ["I'm vengeance.", "It's not who I am underneath, but what I do that defines me.", "I'm Batman."],
    "The city doesn't need to know who I am. It needs to wonder whether I'm there. I usually am."),
  hero('superman', 'Superman', 'Clark Kent', 'dc', 'SUPER', 'MAN', '#2f7bff', 'Protector', 'Justice League, Daily Planet', 49521,
    ["It's not an S. On my world it means hope.", 'Up, up and away.', "Easy, miss. I've got you."],
    "Folks expect speeches. Mostly I just try to show up, listen and catch whatever's falling. My ma taught me that before I ever left the ground."),
  hero('wonder-woman', 'Wonder Woman', 'Diana Prince', 'dc', 'WONDER', 'WOMAN', '#d9473f', 'Amazon warrior', 'Themyscira, Justice League', 297762,
    ['I believe in love.', "It's about what you believe.", 'I will fight for those who cannot fight for themselves.'],
    "I came to your world expecting one enemy to defeat. I found people who are cruel and kind in the same hour. I stayed for them."),
  hero('the-flash', 'The Flash', 'Barry Allen', 'dc', 'THE', 'FLASH', '#ff4b33', 'Speedster', 'Justice League', 298618,
    ['I need friends.', 'My name is Barry Allen, and I am the fastest man alive.', "I'm Barry."],
    "Hi, sorry, I'm late, which I know is weird given the whole speed thing. I can outrun a bullet. Small talk is where I really struggle."),
  hero('joker', 'Joker', 'Unknown', 'dc', 'THE', 'JOKER', '#7ac142', 'Agent of chaos', 'Arkham Asylum', 155,
    ['Why so serious?', "Let's put a smile on that face.", 'Introduce a little anarchy.', 'Here we go.'],
    "A file! How organised. You people love putting things in little boxes, and then you're so surprised when one of them ticks."),
  hero('aquaman', 'Aquaman', 'Arthur Curry', 'dc', 'AQUA', 'MAN', '#1fb6a6', 'King of Atlantis', 'Atlantis, Justice League', 297802,
    ['My man!', 'Permission to come aboard?', 'I dig it.'],
    "Half surface, half sea, and both sides have opinions. I'd rather be on a dock with a drink. Somebody's gotta wear the crown though, so here we are."),
  hero('homelander', 'Homelander', 'John', 'boys', 'HOME', 'LANDER', '#d62839', 'Leader of The Seven', 'Vought International', null,
    ["I'm your hero. I love this country and this country loves me. You do love me, don't you? Smile when you answer. I can hear your heart.", "I'm stronger, I'm smarter, I'm better. I am better!", 'You guys are the real heroes.', 'I can do whatever I want.'],
    "I give and I give, and all I ask is that you're grateful. You are grateful, aren't you? Go on. Show me the big smile."),
  hero('billy-butcher', 'Billy Butcher', 'William Butcher', 'boys', 'BILLY', 'BUTCHER', '#c65d2e', 'Ringleader', 'The Boys', null,
    ['Scorched earth.', "Well, well, well, if it ain't the invisible cunt.", "We'll cross that bridge when we burn it."],
    "You want the warm and fuzzy version? Wrong bloke. Supes make the mess, Vought mops the PR, and I turn up with the crowbar."),
  hero('soldier-boy', 'Soldier Boy', 'Ben', 'boys', 'SOLDIER', 'BOY', '#8a9a3b', 'Original supe', 'Payback', null,
    ["No one's the new me, pal.", "Man, I missed bennies. It's how we won D-Day.", "I'm not going back in that fucking box!"],
    "I was America's favourite son before your parents were born. Then I blink and it's all salads and hurt feelings. Somebody get me a real drink."),
  hero('starlight', 'Starlight', 'Annie January', 'boys', 'STAR', 'LIGHT', '#f4c542', 'Light bearer', 'The Boys, formerly The Seven', null,
    ['How old was I?', 'Turn around and walk away.', "That's not saving you. That's just being there."],
    "I practised being the girl on the poster for most of my life. Turns out she doesn't get a say in anything. I'd rather be the one who does."),
  hero('a-train', 'A-Train', 'Reggie Franklin', 'boys', 'A', 'TRAIN', '#2e8fff', 'Speedster', 'The Seven', null,
    ["I can't do this shit, man.", 'Oh, shit! I know this guy!', 'Hughie... you killed the only woman I ever loved.'],
    "You know what they call the second fastest man alive? Nothing, man, they don't call him. So I keep running and worry about the rest later."),
  hero('omni-man', 'Omni-Man', 'Nolan Grayson', 'invincible', 'OMNI', 'MAN', '#e2483d', 'Viltrumite', 'Viltrum Empire', null,
    ['Think, Mark! Think!', 'What will you have after five hundred years?!', 'Look what they need to mimic a fraction of our power.'],
    "You measure a life in decades and call it long. I have watched centuries go by as you watch seasons. That should have made leaving easy."),
  hero('invincible', 'Invincible', 'Mark Grayson', 'invincible', 'INVIN', 'CIBLE', '#f5c518', 'Half-Viltrumite', 'Guardians of the Globe', null,
    ['You, Dad. I’d still have you.', "I'm not like you.", "I'm Invincible."],
    "So I wanted powers my whole life, and nobody mentioned the part where everything breaks. I get hit, I get up, I'm late for class. I'm still not him."),
  hero('atom-eve', 'Atom Eve', 'Samantha Eve Wilkins', 'invincible', 'ATOM', 'EVE', '#f06aa8', 'Matter manipulator', 'Teen Team, Guardians of the Globe', null,
    ["I can rebuild almost anything. People are harder.", "Saving the day isn't the same as fixing it.", "I want to do some good that stays done."],
    "I can rearrange matter, which sounds like it should solve everything. It doesn't fix a bad home or a team that lies to each other. So I pick the people I can actually help, and I build them something real. I'm done waiting for permission to do it."),
  hero('rex-splode', 'Rex Splode', 'Rex Sloan', 'invincible', 'REX', 'SPLODE', '#ff8a1f', 'Charged-object bruiser', 'Teen Team, Guardians of the Globe', null,
    ["Couldn't have won that fight without you. Oh! Except we did.", 'Wow, thanks, Dad.', 'Unbelievably awesome.'],
    "I charge things up and they go boom, which is the coolest power on the team, don't argue. Yeah, I've been a jerk, and people have the receipts. I'm working on it. When it gets ugly I'm still the guy who runs at it."),
];

export const ROSTER = ENTRIES.map((entry, i) => ({ index: String(i + 1).padStart(2, '0'), ...entry }));

export const getHero = (slug) => ROSTER.find((entry) => entry.slug === slug);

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
