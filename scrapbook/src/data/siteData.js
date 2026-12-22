/**
 * ============================================================================
 *  siteData.js — shudhu ei file edit korlei website live update hoy.
 * ============================================================================
 *
 *  index.html kokhono edit korte hobe na. index.html ei file ta load kore
 *  (prottek bar fresh), tai ekhane kono text/msg change kore GitHub-e push
 *  korlei live site-e change dekha jabe.
 *
 *  - Love Book (Book of Memories): `birthdayBook.pages` -> prottek { author, message }
 *    ekta kore page. Notun msg add korte ekta line add koro, muchte line delete koro.
 *  - Love notes (envelope): `loveNotes`. Add/remove a string here to update
 *    the envelope cards and the Desk note count; HTML edits are not needed.
 *  - Images: '@portrait', '@mewmew', '@heartLetter', '@stamp' hocche website-er
 *    vitore embedded photo. '/stickers/...' path-gulo age moto kaj kore.
 *
 *  Note: file ta ekhon normal browser script (import/export nai). Shesh e
 *  window.SITE_DATA e shob kichu jora hoyeche — oita muche felo na.
 * ============================================================================
 */
const portrait = '@portrait';
const stamp = '@stamp';
const heartLetter = '@heartLetter';
const mewmew = '@mewmew';



/* ---------------------------------------------------------------------------
 * 1. The people
 * ------------------------------------------------------------------------ */

const person = {
  name: 'Tafi',
  shortName: 'Tafi',
  birthday: '28th December',
  photo: portrait,
  photoAlt: 'A portrait of Tafi',
};

const sender = {
  name: 'Zaara',
  signature: 'Zaara',
  whatsappNumber: '8801746995491',
};

/* ---------------------------------------------------------------------------
 * 2. The little letter (the small animated envelope on the home page)
 * ------------------------------------------------------------------------ */

const littleLetter = {
  from: 'Meowty',
  date: '28 · 12 · 2026',
  greeting: 'Dear Tafi,',
  // Notes shown in the little envelope on the flipped birthday preview.
  notes: [
    'Happy birthday, — MWAHHHHH!!!',
    'Wishing you a very very hapi hapi  dayyyy.. Please hear HAMSAMNIIII HAMSAMNIIIII :3',
    'You make ordinary moments feel like stories worth keeping.',
    'kintu amake boka dewa komao bujhcho',
    'Amake shundor shundor pic tule diba ok??',
    'Always in your corner.',
  ],
  paragraphs: [
    'I hope this little letter finds you smiling in that way that makes every room feel warmer.',
    'Thank you for being the softest, bravest, most ridiculous part of my days.',
    'May this year be gentle with your heart, loud with your laughter, and full of every little thing you quietly wish for.', 
    'Bangla kothay boli I JUST WANT TMI JENO aager motoi thako jmn 1st meet er din chila,,, that was best.',
    'Though I can adapt with your changes but its hurtful :((',
  ],
  closing: 'Always in your corner,',
  signature: 'Meowty',
  stamp,
};

/* ---------------------------------------------------------------------------
 * 3. Fixed Book of Memories pages. Edit these messages directly in this file.
 * ------------------------------------------------------------------------ */

const birthdayBook = {
  title: 'Book of Memories',
  pages: [
    { author: 'Namira', message: 'Happy birthday bhaiya, onek bhalo thaken , shukhi thaken jibone, asha kori Allah apnar shob moner asha puron korbe Ameen ar amar chotto bon ta ke dekhe raikhen. o choto khato bhul kore felle oke ekla fele jeyen na, apnake o onek bhalobashe shudhu show korte kom pare. ar amar jonne dua koirenn. Allah Hafeez and obviously bhaiya treat chara CHOLBENAAA 😔' },
    { author: 'Munii', message: 'Assalamu walaikum Vaiya Happiest birthday to you 🎉 Dua kori apni life ey onk onk valo koren.Apnake dekhle lage amr hariye jawa vai, asholei lage apni amr Vai. Zaara onk bolod, or onk onk care koiren ar ulta palta kichu korle amk boilen oke topash kore fele dibo.Onk valo thaken vaiya, again happiest birthday to you'},
    { author: 'Motul', message: 'Rafi bhai happy birthday . Love you, treat diyen.Telapoka re pidayen' },
    { author: 'Bayjid', message: 'Dst,Jibone onek manusher sathe porichoi hoi,oneke ar sathe friendship hoi,But kisu manush theke jai jara friend ar theke aktu besi kisu hoye jai.Tui thik amar kase temon akhon.Tor sathe onek sriti jome ase, Kokhon o Tor basai giye thaka, Kokhon o tui amare khawas, Ami tore khawai,amar majhe majhe jogra hoi amar mil hoye jai. Sothhi bolte,Tor sathe katano ay choto choto muhuryohguloi akhdin boro memory hoye thakhbe.Tore friend hisabe paisi thik e...but somporko tah Kokhon jeh vai ar moto hoye gese,seta bujhte pari nai.Rokter somporko nah thaktew kisu somporko hridoy a onek kaser hoi..Jibone onek onek boro ho,nijer dream puronekor,sobsomoi vlo thakis.Tor jibone jeno hasi ar ovab nah hoi.Ar mone rakhis treat dite vulbi nah🙂Again, Happy birthday, Brother.!Vlo thakis,Taka Again many many happy returns of this day.'},
    { author: 'Ayaan', message: 'Happy Birthday CR7 🎂🥳 Wishing you a day full of happiness, laughter, and lots of loveMay this year bring you success, good health, and all your dreams come true. Keep smiling and keep shining always! Enjoy your special day, CR7 ❤️ Ayaan'},
    { author: 'Rayhan', message: 'Assalamualaikum bhaiya. Wishing you a very Happy Birthday! May you always find reasons to smile, keep growing as a person, and continue making my beloved sister happy. Stay blessed!' },
    { author: 'Nowshed', message: 'Happy birthday🎂🫂  amr bondhutto purno somporker manush🫡🎂. Sarajibon valo thako, life a onek shine koro r sobsomoy same rafi thako aitai chawa. Onek boro hoye gesi amra still we are together jemonta amra chilam chotobelay. Happy birthday again and definitely missing our usual hangout 🙂🫂' },
    { author: 'Metol', message: 'Happy Birthday, Rafi Bhai.. Wishing you a year full of exciting experiences, new achievements, and little moments worth remembering. Hope you have a wonderful day and an even better year ahead. And keep making Zaara smile!' },
    { author: 'Auhana', message: 'Assalamu alaikum, bhaiyaa..Happy Birthdayy...Dua kori life e oneek shine korenn. and zaarar nakhrein shojjo korenn...May you get all the success and happiness you wish for bhaiyaa. and happiest birthdayy againn🎉✨' },
    { author: 'Nabiha', message: 'Happiest birthday dulaaabaaaiiii...Onk onk Dua roilo Life in Sha Allah onk shine korben...Amader zaara keo happi eakhben nijeo happi thakben....Onk onk Dua fu fu' },
    { author: 'Simi', message: 'Happy Birthday, Viya! Wishing you a fantastic year ahead filled with good health, happiness, and immense success in everything you do. and last but not the least u got a beautiful woman as ur gf,, she really have a very kind heart so yeah be good to her 💀and thats all I wanna see,, stay safe and stay blessed!!🎈.' },
    { author: 'Zara', message: 'Happy birthday bhaiya,,, wish you get a long and happy life. amar jonno doa koriyen and keep zaara safe.' },
    { author: 'Aohona', message: 'Happy Birthdayyy bhaiyaa. Oneek onek happy thaken bhalo thaken and zara ke happy rakhen. Best wishes for your future.' },
    { author: 'Fatema', message: 'Happy birthday Rafi bhaiya..Wishing you a day full of happiness and a year full of beautiful memories!' },
    { author: 'Umama', message: 'Our dearest boro bhai, Rafi bhai, we wish you a happy birthday... May Allah keep you in the most superior life, and give you a lot of barakah and obviously grant you a  prosperous life with your beloved life partner.One more thing to say... You are very lucky to have Zaara in your life, so is she. Cherish her with all of your loyalty, love and care.' },
    { author: 'Ramisa', message: 'Happy Birthday Vaiyaa!Wishing you a life full of happiness, success, peace and countless beautiful moments.. And honestly, I think one of the luckiest things in your life is having someone like Zaara by your side. I know her as a university friend, and I can genuinely say shes one of the sweetest, most genuine and wonderful people Ive come across🫶 Shes kind-hearted, supportive, thoughtful and has a way of making the people around her feel special😭.. Shes truly a rare kind of person, and anyone who gets to have her in their life is lucky.May your birthday be as special as the person you get to share your life with, because someone like her is a blessing worth appreciating every single day.I hope you always appreciate her, keep that beautiful smile on her face and give her all the love, respect and happiness she deserves.Stay blessed, keep growing and keep being an amazing person. Have the best birthday! ✨'},
    ],
};

/* ---------------------------------------------------------------------------
 * 4. Envelope notes. Each string becomes one card in the Envelope of Love.
 * ------------------------------------------------------------------------ */

const loveNotes = [
  'Now Zaara speaking..... ehmmmmm ehmmmmmm.',
  'Ektu sriticharon korii... mwehehehhehehehehheeee',
  'Remember?? First convo er din tmi jemon mon diye shuntesila, amader match hoye gesilo excursion er kahini diye?',
  'Those voice notes, tuition er stories, gaan er VMs—tmr oi interest ta dekhei I  was like,,, asholei when a man falls in love ora ato attention dey? But I was cautious j na na eta trappppppppppp fs!! XD.',
  'Tmi nij theke amar highlights dekhta, stalk korta like konta amk happy banabe, amr kotha mone rakhta, amr kache kichu chawa lagto na hehe.',
  'First meet er din ami koto clumsy chilam, chul elomelo, daat e lipstick,ewwwww,,, but thanks j tmi toh ekbaro judge koro nai.',
  'Bag carry korte tmr kono kosto chilo na, rasta e pashapashi hete amr kotha gulo shunta,,, shondha bela hattam amra mone ase photocopyr kotha bole? Lmfao That was iconic!!.',
  'Kichu ekta dekhe takiye thaklei tmi ask korta kine dibo naki—oi choto jinish gulo ekhono bhuli nai dekhso amr brain koto sharp.',
  'Prothom dike tmi jemon assurance dita, ekta safe space banata, shei manush ta k ami khub miss kori yk. Hae youve workloads but ki korar :(( amro aager moto efforts dewa hoyna.. sowwie!!',
  'Prottek bday te jersey amr main target but ebar dibona cz somehow Ive run out of stock,, ami khujchi but new pacchina ja ja dekhsi youve all those...anyways,,hope you like this litoll thing plsplsplsplsplsplsplspls.',
  'Ager Rafi te emon ekta spark chilo je ami nij thekei effort ditam,oita ami ekhono miss kori though',
  'Bolte bolte kn jani badminton er scene mone porlo... 1st meet e ami koto yk harsh chilam,,, waiter keo chokh gorom dekhaisi cork o deinai park e ,,, hehe oikhane tmr soft cute lil boy version ta amr fav though..',
  ':( amake ekhon khali boka dey posa,,',
  'Bazar er kotha bole ber howa, haat te haat te golpo kora—oi simple din gula tmr kacheo jmn special, amar kacheo tmn special.',
  'Tmi jkhn amr clumsy side ta ke cute bolta, tokhon mone hoito amr nijeke hide kora lagbe na.',
  'Tmi prothom thekei ekta listener chila, critic na—r oitai amake tmr kache tanse tbh.',
  'Tmi amr story gula nije theke dekhta, ask korta, kono reminder chara.',
  'Not gonna lie, tmr oi old energy ta ekhono amar sobcheye favorite version.',
  'Ami ekhono mone ase tmi jkhn amr kotha shune bolta je sob thik hoye jabe pera nai,,, hope dita,, motivate korta,, specially ISSB times.',
  'Tmi jkhn amr choto choto choice gulo te interest nita, amar khub bhalolagto.',
  'Ager din gulor kotha bhabte gele kharap lagleo,that was nostalgic, and when you say amdr moddhe core jinish ta koi?? oita ekhono real.',
  'so donn worriii,,, just lob me hehe',
  'Amar kotha gulo tmi tokhon catch korta thikmoto, ekhonkar moto miss korta na amar aager version.',
  'Ager Rafi r moto patience jodi abar fire ashto reee, ami half kotha emnei bhule shongshar start kore ditamm bhaiii.',
  'Tmi amr life er lucky charm though.',
  'Cz somehow after you came,,my life,,, it became better.',
  'First meet er por I was just smiling,,, I wrote a whole paragraph j eshob eshob hoisilo..just you te,,, jodi bhule jai tai,, ekhn toh id e nai XD',
  'Tmi amr choto choto bhalolaga gula ke boro kore dekhta tkhn, dismiss korta na.',
  'Ager kahini ta chilo amar comfort zone, jekhane ami nijer moto thakte partam.',
  'Tmi jkhn amr mood off thakleo pashe thakta,,,life was good ami yap kortam aro. Eta kn hoise oita kn hoise,,,',
  'Honestly, tmr oi purono warmth ta ke ami ekhono respect kori....miss o kori.',
  'Tmi jano tmr smile amr fav?? Ive those pics as well,,Its cuteeeeeee aaaaaaaaaaaaaaaaaaaaaaaaaaa',
  'Ager din gulor tmi chila amar safe harbor, kono condition chara.',
  'Bhalolagto bhai kotokisu korsiii eksathe, though Im trying ekhn familyr permission niye korar,churichupi ghurte nh beroyyyy,so you need to respect that.',
  'Amar life er onek kotha ami aage tmr sathei first share kortam tkhn.',
  'Tmi jkhn amr choto choto abdar gula ke boro kore nita, oita khub sweet chilo.',
  'Ager kahini r oi soft moments gula amar memoryr r sobcheye nostalgic scenes.',
  'Tmi amr jonno joto tuku koro na keno, Im always grateful to have you by my side',
  'Tmi jkhn amr kotha shune bolta je ami achi, aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa hehe :)) bhallagto.',
  'Though life has changed much,, cz tkhn tmi onno jaygay ekhn tmi onno jaygay,, still its us vs the problem right??.',
  'Notun routine, alada time, zero patience—tao tmk stranger bhabte mon chay na,,,,cz after all its me n you.',
  'Amader moddhe jokhon room ta silent hoye jay, prothom e raag uthe na, shudhu lage koto shundor bhabe amra agee chilam.',
  'Ei season er koyekta quiet burn niye ghurtesi, beshirbhag ei wall howar por theke amader moddhe.',
  'Majhe majhe chup hoye jai ,,tmk punish korar jonno na, nijer mon bar bar bolte bolte jokhon complaint er moto lage, tokhon besi lage.',
  'Tmr kotha gulo jokhon ektu heavy lage, ami bujhi tmi o tired,,,,just chai na majhkhane amra nijeder haray feli.',
  'Sob kichu scheduled ar rushed lagle ektu sting kore...... but ki korar',
  'Nijer heavy feelings gula k ekhn shantona dei j peranai pore bolboni he,ll listen jkhn thanda hbe but pore actually it gets skipped',
  'Lately the hardest part is not the distance, it is how careful we became without meaning to.',
  'I still want a day where I do not have to shrink my feelings just to keep things calm.',
  'Even when it stings, I am not keeping score—I just want us to talk easily again.',
  'If we soften our tone a little, maybe we can actually hear each other again. anyways...',
  'Happiest birthday, Tafi—ajker din ta ontoto tmr aager energy r moto bright hok.',
  'r hae, ajke nij theke msg dile kichu kombe na. dui poyshar ego falay msg diba huh',
  'why its always like amr e shobshomoy aage reach kora laage??',
  'jaihok',
  'Happy birthday to the boy who started my favorite story, even if he needs reminders now.',
  'Happiest birthday to my favourite man, and honestly, the fact that you still surprise me is half the fun.',
  'I opened a small complaint box for the year (inside my whatsapp inbox), mostly to prove I still pay attention to every detail.',
  'Take today as your official license to be expressive without acting like it costs you dignity.',
  'May your coffee stay strong, your excuses stay short, and your patience stay undefeated.',
  'You carry a quiet kind of resilience that I admire way more than I ever admit out loud.',
  'Thank you for the moments you showed up steady, even when the rest of my week felt unhinged.',
  'I love the way your mind works when you stop defending yourself and just think out loud.',
  'There is something grounding about your presence that makes ordinary rooms feel less noisy.',
  'You have a rare ability to call me a moda bilai and moda.... but defending yourself from calling you modaa instead,, like bhaiiii atoooooooo insulttttttttt k koreeeeeeeeeeeeee uffffffffffffffffff',
  'Even on your busiest days, there is a soft core in you that I genuinely respect.',
  'I appreciate how you try to figure things out in your own stubborn, roundabout way.',
  'Watching you grow into your own standards makes me proud in a way that has nothing to do with romance.',
  'You are sharper than you let on, and lowkey funnier when you drop the serious act.',
  'Thank you for every late-night check-in, every half-asleep reply, and every attempt to meet me halfway.',
  'Your loyalty has a weight to it that most people only talk about.',
  'There is real warmth in you whenever you stop treating life like an obstacle course.',
  'I am grateful for the version of you that chooses honesty over pride, even if it takes a minute.',
  'I love how protective you can be when you actually let your guard down.',
  'Uni life would be way more boring without you,,, even though I don like that part at 6,o clock in the morning,,, thats worst.',
  'I like putting the girliest Snapchat filter on your face because I know you hate it.',
  'Consider that flower pinkyyy lipstick filter as my official birthday gift to you. You are welcome.',
  'You owe me a decent meal just for your lab report thing this semester.',
  'We need to save money to have chicken nuggets and seafood boils, unless your budget is stuck in Do Not Disturb too.',
  'I want both of our mothers to see two happy souls, not a live debate club.',
  'Being someone my mother can actually rely on is the real flex—take notes. So I want you to be that one.',
  'Sorry if my words hit a little too sharp—you know I say the truth with love. Ladies are always right specially when she is yours.',
  'At the end of the day, you are still my favourite person to bother everytime.',
  'Happy birthday again, Tafi.MWAHHHHHHHHHHHHHHHHHHHHHHHHHHH.',
  'at the end I wanna say,,  NANI NANA RE BIYA KOIRA FALAISE AAM MOIRAAAAAA GESEEEE AAAAAAAAAA',
];

/* ---------------------------------------------------------------------------
 * 5. Home page labels
 * ------------------------------------------------------------------------ */

const home = {
  greeting: `Dear Tafi`,
  date: person.birthday,
  letterButton: `Click Here ${person.name}`,
  notesButton: `From ${sender.name}`,
  scrapbookLabel: 'Our Scrapbook',
};

/* ---------------------------------------------------------------------------
 * 6. Scrapbook: memories
 * ------------------------------------------------------------------------ */

const memories = [
  {
    title: 'The first hello',
    date: 'Where it all began',
    caption: 'I kept yapping and it started so awkwardly... from harmlessly stalking you to now planning my whole life around you.',
    image: person.photo,
    imageAlt: person.photoAlt,
    imageFit: 'cover',
  },
  {
    title: 'Late-night talks',
    date: '2 a.m. texts',
    caption: 'We literally talked as if we have known each other for years, like it was always meant to be',
    image: mewmew,
    imageAlt: 'A tiny cat holding a heart',
    imageFit: 'contain',
  },
  {
    title: 'You + me',
    date: 'Our favourite equation',
    caption: 'Two little black cats, one very big feeling. It has always been us.',
    image: '/stickers/cat-hugging.webp',
    imageAlt: 'Two kittens hugging',
    imageFit: 'contain',
  },
  {
    title: 'Flowers for you',
    date: 'Just because',
    caption: 'A tiny bouquet for my man who makes absolutely everything bloom.',
    image: '/stickers/sticker-3.webp',
    imageAlt: 'Pressed flower bouquet sticker',
    imageFit: 'contain',
  },
  {
    title: 'The little things',
    date: 'Kept on purpose',
    caption: 'Songs, screenshots, inside jokes, and moments I kept because they were ours.',
    image: heartLetter,
    imageAlt: 'A fabric heart with a stitched arrow',
    imageFit: 'cover',
  },
  {
    title: 'Your main-character era',
    date: 'A little birthday magic',
    caption: 'A little Gotham energy for my favourite birthday hero.',
    image: '/stickers/cat-glasses.webp',
    imageAlt: 'A cat wearing glasses and a bow',
    imageFit: 'contain',
  },
];

/* ---------------------------------------------------------------------------
 * 7. Scrapbook: timeline
 * ------------------------------------------------------------------------ */

const timeline = [
  {
    date: 'Day one',
    title: 'The first hello',
    text: 'One way of stalking. Sudden msg to get rid of embarassment and, No idea that it would become the start of something I would want to remember forever.',
  },
  {
    date: 'Soon after',
    title: 'The first real laugh',
    text: 'Remember the video call session...?? I was literally making videos of your laugh.. It was cute.',
  },
  {
    date: 'Somewhere in between',
    title: 'The late-night texts',
    text: 'Sleepy eyes, stories, and promises to talk tomorrow. Somehow, midnight became my favourite time zone.',
  },
  {
    date: 'A favourite chapter',
    title: 'The first “I love you”',
    text: 'Three little words that made the whole world feel quieter, warmer, and a lot more like home.',
  },
  {
    date: person.birthday,
    title: `Today — your birthday`,
    text: 'And here we are: celebrating you, the person who made all of these little moments add up to something beautiful.',
    highlight: true,
  },
];

/* ---------------------------------------------------------------------------
 * 8. Scrapbook: reasons + wish jar
 * ------------------------------------------------------------------------ */

const reasons = [
  {
    front: 'Your smile',
    back: 'It arrives before you even say a word — and somehow fixes the whole day.',
  },
  {
    front: 'Your laugh',
    back: 'Loud, cute, contagious. My favourite sound in any room.',
  },
  {
    front: 'Your kindness',
    back: 'You notice the little things people need before they even ask.',
  },
  {
    front: 'Your strength',
    back: 'You keep going, keep growing, keep becoming — and you make it look UwU.',
  },
  {
    front: 'Your presence',
    back: 'Everything feels calmer, softer, and a little more like home when you are around.',
  },
  {
    front: 'Your plans',
    back: 'The way you light up when you talk about them is proof that the future is lucky to have you.',
  },
];

const wishes = [
  'A year full of soft mornings, good coffee, and zero skipped desserts.',

  'The courage to chase the things that make your eyes light up.',

  'People who love you loudly, exactly as you are.',

  'A hundred tiny moments that make you feel ridiculously lucky.',

  'Every door you knock on opening into something better than you imagined.',

  'A life that feels as beautiful as the way you make other people feel.',

  'More laughter than your ribs can handle, and someone always there to catch you.',

  'A front-row seat to every dream you have been quietly working toward.',
  
  'Slow Sunday mornings with tangled blankets, warm sunlight, and nowhere we actually have to be.',

  'The kind of peace that makes you forget how loudly the rest of the world usually spins.',

  'A hundred inside jokes that make zero sense to anyone else, and still ruin our composure in public.',

  'Always being the first person I look for in a crowded room, even when I already know where you are.',

  'Late-night drives with the windows down, questionable playlists, and conversations that accidentally turn into 3 AM.',

  'The comfort of knowing you never have to shrink yourself, perform, or carry the heavy stuff alone.',

  'A year where every risky leap you take lands you somewhere softer and better than you planned.',

  'Quiet evenings where we don’t even have to talk—just existing in the same space feels enough.',

  'All the little versions of you—past, present, and future—finally feeling completely safe and loved.',

  'More spontaneous desserts, half-finished coffees, and excuses to stay out just a little bit longer.',

  'Someone who remembers how you take your tea, what makes you overthink, and when you just need a hug.',

  'A life full of green lights, good hair days, and flights that never get delayed when you’re tired.',

  'The kind of laughter that steals your breath, blurs your eyeliner, and makes your cheeks actually hurt.',

  'Always having a safe place to fall apart, zero judgment, and two hands ready to help put you back together.',

  'Tiny, unannounced acts of love that remind you you’re someone’s favorite part of the day.',

  'The bravery to outgrow things that no longer feel like home, and the grace to welcome what does.',

  'A camera roll overflowing with blurry photos, terrible selfies, and memories we’ll be obsessed with in ten years.',

  'Waking up next to someone who still looks at you like you’re the best plot twist of their life.',

  'Seasons that feel lighter, deadlines that feel kinder, and wins that are way bigger than you expected.',

  'Never having to wonder if you’re too much, because to the right person, you’re effortlessly enough.',

  'The luxury of taking your time, changing your mind, and still being fiercely supported every step of the way.',

  'A hundred moments where you pause, look around, and think, yeah, I really made it to the good part.',

  'Warm hoodies that still smell like your favorite person, especially on the days you feel a little lost.',

  'Every quiet prayer you’ve ever whispered finally turning into something you can actually hold.',

  'The kind of love that feels like taking off uncomfortable shoes after the longest day of your life.',

  'More beach sunsets, rooftop dinners, and unplanned detours that end up being the best part of the trip.',

  'A mind that’s finally gentle with itself, and a heart that never forgets how rare it is.',

  'Always having someone in the audience clapping the loudest—even before anyone else knows what you built.',

  'Long hugs that reset your entire nervous system and fix things that words never really could.',

  'Finding magic in the mundane—grocery runs, rainy afternoons, and arguing playfully over what to eat.',

  'A year where you don’t just survive the chaos, you actually get to enjoy the view.',

  'The kind of chemistry that stays effortless even after the honeymoon phase turns into real life.',

  'Good books, cold iced coffee, clear skies, and the energy to actually do the things you’ve been putting off.',

  'Being loved in a way that feels calm, steady, and unmistakably real—never like a guessing game.',

  'More nights where we lose track of time talking about everything from childhood dreams to weird conspiracy theories.',

  'Every closed chapter leading you straight into a room where you finally feel completely understood.',

  'The softness to keep caring deeply, paired with the boundaries to protect your peace fiercely.',

  'A front-row seat to watching you become the exact person you used to stay up at night hoping to be.',

  'Little reminders tucked into ordinary days that you are adored, noticed, and deeply appreciated.',

  'Zero regret over the risks you took, the people you chose, and the time you spent being unapologetically happy.',

  'The kind of partnership where we’re both stubborn about making each other’s lives a little easier.',

  'Warm soup when you’re sick, cold drinks when you’re stressed, and unwavering loyalty when things get messy.',

  'A year packed with the kind of good news you can’t wait to call your favorite person about.',

  'Never running out of curiosity, playlists worth gatekeeping, or reasons to dress up just because.',

  'Holding hands across the table like we’re still secretly thrilled we get to be here together.',

  'The quiet confidence of knowing you’re deeply loved even on the days you don’t feel particularly lovable.',

  'More shared headphones, stolen fries, and lingering goodbyes that turn into five more minutes.',

  'A future that looks nothing like your fears and everything like the dreams you almost kept to yourself.',

  'Always coming home to a love that doesn’t fade, doesn’t flinch, and still feels a little bit like magic.',
];

/* ---------------------------------------------------------------------------
 * 9. Scrapbook: page copy
 * ------------------------------------------------------------------------ */

const scrapbook = {
  title: 'Our Scrapbook',
  intro:
    'Some people are made of moments. This is a handful of mine with you — the memories, the tiny milestones, the wishes, and the stickers I could not resist.',
  footer: 'Made with love, a little bit of code, and far too many stickers.',
};

/* ---------------------------------------------------------------------------
 * 10. Keepsake wallet (Book of Memories-er last page e button) + Voice note
 *     (Envelope of Love-er SHESH note e)
 * ------------------------------------------------------------------------ */

// Gotham coffee-date voucher. Flipbook-er last page theke wallet khole,
// card slide kore ber kore, download / redeem kora jay.
// Image file ta rakho:  assets/voucherlol.png (portrait ba landscape -- card nijei size adjust kore)
const keepsake = {
  buttonLabel: 'Open your keepsake',
  eyebrow: 'A keepsake from Meowty',
  title: 'Midnight & Velvet',
  card: {
    frontTitle: 'Midnight & Velvet',
    frontSubtitle: 'a private coffee night for two',
    memberLabel: 'Diamond member',
    number: 'No. 001',
    backTitle: 'Coffee night voucher',
    backSubtitle: 'good for one unhurried evening',
    items: ['Two cups of your choice', 'One dessert to share', 'Long talks, phones away'],
    dateLabel: 'Date',
    withLabel: 'With',
    footer: 'Valid any night after sunset. Redeem with a smile.',
  },
  hint: 'Slide the card out of the wallet',
  downloadLabel: 'Save my voucher',
  downloadName: 'Midnight-Velvet-Voucher.png',
  redeemLabel: 'Redeem it',
  redeemText: "Hey Zaara \u2615 I'm redeeming my Midnight & Velvet coffee voucher! When's our coffee date?",
};

// Envelope of Love-er SHESH note-er niche voice note player.
// File ta rakho: photos/hehe.mp3 (GitHub Pages deploy-er shathe copy hoy).
// src faka ('') rakhle voice note player dekhabe na.
const voiceNote = {
  src: 'photos/hehe.mp3',
  title: 'A voice note from Zaara',
  caption: 'Press play, Rafi \u{1F3A7}',
};
/* ---------------------------------------------------------------------------
 * Do not remove: hands everything above to the website.
 * ------------------------------------------------------------------------ */
window.SITE_DATA = { person, sender, littleLetter, birthdayBook, loveNotes, home, memories, timeline, reasons, wishes, scrapbook, keepsake, voiceNote };
