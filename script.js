'use strict';

/* =========================================================================
   NIKOMU NEVĚŘ — script.js
   Kompletní herní logika party hry Nikomu Nevěř (mechanika Impostora).
   Žádné závislosti, žádný backend — vše běží čistě v prohlížeči.

   Obsah souboru:
   1. DATA — předdefinovaná témata (min. 50 slov v každém)
   2. STORAGE — práce s LocalStorage (vlastní témata, poslední nastavení)
   3. STATE — globální stav hry
   4. UTILITY funkce
   5. RENDER funkce — vykreslování jednotlivých obrazovek
   6. GAME LOGIC — spuštění hry, odhalování rolí, konec hry
   7. THEME MANAGER — správa vlastních témat, import/export
   8. EVENT LISTENERS — propojení UI s logikou
   9. INIT — spuštění aplikace
   ========================================================================= */


/* =========================================================================
   1. DATA — vestavěná témata
   ========================================================================= */

const BUILT_IN_TOPICS = {
  'Filmy': [
    'Titanic', 'Matrix', 'Avatar', 'Gladiátor', 'Forrest Gump', 'Pulp Fiction',
    'Kmotr', 'Sedm', 'Skleněná past', 'Rocky', 'Vetřelec', 'Predátor',
    'Terminátor', 'Star Wars', 'Pán prstenů', 'Harry Potter', 'Jurský park',
    'Šrek', 'Toy Story', 'Hledá se Nemo', 'Král lev', 'Aladin', 'Mrazík',
    'Kolja', 'Obecná škola', 'Pelíšky', 'Samotáři', 'Vratné lahve',
    'S tebou mě baví svět', 'Tři oříšky pro Popelku', 'S čerty nejsou žerty',
    'Pyšná princezna', 'Interstellar', 'Inception', 'Nedotknutelní',
    'Zelená míle', 'Rain Man', 'Mlčení jehňátek', 'Casablanca',
    'Bláznivá střela', 'Piráti z Karibiku', 'Doba ledová', 'Auta',
    'Úžasňákovi', 'Batman', 'Joker', 'Spider-Man', 'Avengers', 'Iron Man',
    'Deadpool', 'Wolverine', 'Godzilla', 'King Kong', 'Jumanji',
    'Casino Royale', 'James Bond', 'Mission: Impossible', 'Rychle a zběsile',
    'John Wick', 'La La Land',
  ],
  'Seriály': [
    'Přátelé', 'Simpsonovi', 'Hra o trůny', 'Breaking Bad', 'Ztraceni',
    'Dr. House', 'Sherlock', 'Stranger Things', 'The Office',
    'Teorie velkého třesku', 'Peaky Blinders', 'Narcos', 'Vikingové',
    'Černobyl', 'Mladý Sheldon', 'Rick a Morty', 'Griffinovi', 'South Park',
    'Ulice', 'Ordinace v růžové zahradě', 'Kriminálka Anděl', 'Dexter',
    'Prison Break', 'Moderní rodina', 'Jak jsem poznal vaši matku',
    'Chirurgové', 'Kravaťáci', 'Better Call Saul', 'The Crown',
    'Money Heist', 'Zaklínač', 'Umbrella Academy', 'Sex Education',
    'Euforie', 'Bridgertonovi', 'Mandalorian', 'Westworld', 'Temný případ',
    'Fargo', 'Twin Peaks', 'Akta X', 'Skins', 'Gossip Girl',
    'Prolhané krásky', 'Deníky upírů', 'Lovci duchů', 'Arrow', 'Flash',
    'Sabrina', 'Squid Game', 'Emily in Paris', 'Ted Lasso', 'The Boys',
    'Loki', 'WandaVision', 'Panství Downton', 'Rodina Soprano', 'Mad Men',
    'Prádelna', 'Seinfeld',
  ],
  'Jídlo': [
    'Pizza', 'Špagety', 'Guláš', 'Svíčková', 'Knedlíky', 'Řízek',
    'Bramborák', 'Halušky', 'Sushi', 'Ramen', 'Pho', 'Tacos', 'Burrito',
    'Nachos', 'Hamburger', 'Hot dog', 'Lasagne', 'Rizoto', 'Gnocchi',
    'Carbonara', 'Kari', 'Kebab', 'Gyros', 'Falafel', 'Humus', 'Palačinky',
    'Lívance', 'Koláč', 'Štrůdl', 'Buchty', 'Vdolky', 'Chleba', 'Rohlík',
    'Croissant', 'Bageta', 'Omeleta', 'Míchaná vejce', 'Caesar salát',
    'Caprese salát', 'Boršč', 'Pelmeně', 'Dim sum', 'Paella', 'Tapas',
    'Fondue', 'Raclette', 'Sashimi', 'Tempura', 'Pad thai', 'Tortilla',
    'Quesadilla', 'Chilli con carne', 'Vývar', 'Bramborová kaše',
    'Hranolky', 'Popcorn', 'Zmrzlina', 'Tiramisu',
  ],
  'Nápoje': [
    'Voda', 'Káva', 'Čaj', 'Mléko', 'Limonáda', 'Kola', 'Fanta', 'Sprite',
    'Pomerančový džus', 'Jablečný džus', 'Smoothie', 'Koktejl', 'Mojito',
    'Margarita', 'Piña colada', 'Pivo', 'Víno', 'Šampaňské', 'Whisky',
    'Vodka', 'Rum', 'Gin', 'Tequila', 'Brandy', 'Cider', 'Energetický nápoj',
    'Ledový čaj', 'Kakao', 'Espresso', 'Cappuccino', 'Latte', 'Americano',
    'Matcha', 'Horká čokoláda', 'Minerálka', 'Tonik', 'Sodovka', 'Burčák',
    'Medovina', 'Absinth', 'Slivovice', 'Becherovka', 'Fernet', 'Mošt',
    'Kombucha', 'Proteinový nápoj', 'Iontový nápoj', 'Grog', 'Punč',
    'Svařák', 'Sekt', 'Prosecco', 'Martini', 'Long Island Iced Tea',
    'Bloody Mary', 'Daiquiri',
  ],
  'Zvířata': [
    'Pes', 'Kočka', 'Kůň', 'Slon', 'Lev', 'Tygr', 'Medvěd', 'Vlk', 'Liška',
    'Zajíc', 'Králík', 'Veverka', 'Jelen', 'Srnec', 'Kanec', 'Ovce', 'Koza',
    'Kráva', 'Prase', 'Kohout', 'Slepice', 'Kachna', 'Husa', 'Krocan',
    'Papoušek', 'Orel', 'Sokol', 'Sova', 'Vrána', 'Holub', 'Delfín',
    'Velryba', 'Žralok', 'Tuleň', 'Mrož', 'Tučňák', 'Krokodýl', 'Aligátor',
    'Had', 'Želva', 'Ještěrka', 'Chameleon', 'Žirafa', 'Zebra', 'Nosorožec',
    'Hroch', 'Opice', 'Gorila', 'Šimpanz', 'Klokan', 'Koala', 'Panda',
    'Jezevec', 'Vydra', 'Krtek', 'Myš', 'Potkan', 'Netopýr',
  ],
  'Slavné osobnosti': [
    'Albert Einstein', 'Marilyn Monroe', 'Charlie Chaplin', 'Elvis Presley',
    'Michael Jackson', 'Madonna', 'Beyoncé', 'Rihanna', 'Taylor Swift',
    'Ed Sheeran', 'Leonardo DiCaprio', 'Brad Pitt', 'Angelina Jolie',
    'Tom Hanks', 'Will Smith', 'Johnny Depp', 'Keanu Reeves',
    'Robert Downey Jr.', 'Scarlett Johansson', 'Jennifer Aniston',
    'Cristiano Ronaldo', 'Lionel Messi', 'Roger Federer', 'Serena Williams',
    'Usain Bolt', 'Michael Jordan', 'LeBron James', 'Muhammad Ali', 'Pelé',
    'Diego Maradona', 'Napoleon Bonaparte', 'Julius Caesar', 'Kleopatra',
    'Isaac Newton', 'Nikola Tesla', 'Charles Darwin',
    'Wolfgang Amadeus Mozart', 'Ludwig van Beethoven', 'Leonardo da Vinci',
    'Pablo Picasso', 'Vincent van Gogh', 'William Shakespeare',
    'Franz Kafka', 'Karel Čapek', 'Václav Havel',
    'Tomáš Garrigue Masaryk', 'Bill Gates', 'Steve Jobs', 'Elon Musk',
    'Mark Zuckerberg', 'Winston Churchill', 'Mahátma Gándhí',
    'Nelson Mandela', 'Martin Luther King',
  ],
  'Sporty': [
    'Fotbal', 'Hokej', 'Basketbal', 'Volejbal', 'Tenis', 'Stolní tenis',
    'Badminton', 'Golf', 'Baseball', 'Americký fotbal', 'Rugby', 'Házená',
    'Atletika', 'Plavání', 'Cyklistika', 'Triatlon', 'Box', 'MMA', 'Judo',
    'Karate', 'Taekwondo', 'Šerm', 'Lukostřelba', 'Střelba', 'Vzpírání',
    'Kulturistika', 'Gymnastika', 'Krasobruslení', 'Rychlobruslení',
    'Lyžování', 'Snowboarding', 'Biatlon', 'Skoky na lyžích', 'Sáňkování',
    'Bobování', 'Curling', 'Veslování', 'Kanoistika', 'Surfing',
    'Windsurfing', 'Potápění', 'Skateboarding', 'Horolezectví', 'Squash',
    'Kriket', 'Motokros', 'Formule 1', 'Rally', 'Šachy', 'Bowling',
    'Šipky', 'Petanque', 'Přetahování lanem', 'Parkour',
  ],
  'Státy': [
    'Česko', 'Slovensko', 'Německo', 'Rakousko', 'Polsko', 'Francie',
    'Itálie', 'Španělsko', 'Portugalsko', 'Velká Británie', 'Irsko',
    'Nizozemsko', 'Belgie', 'Švýcarsko', 'Švédsko', 'Norsko', 'Finsko',
    'Dánsko', 'Island', 'Rusko', 'Ukrajina', 'Maďarsko', 'Rumunsko',
    'Bulharsko', 'Řecko', 'Turecko', 'Chorvatsko', 'Srbsko', 'Slovinsko',
    'USA', 'Kanada', 'Mexiko', 'Brazílie', 'Argentina', 'Kolumbie', 'Peru',
    'Chile', 'Egypt', 'Maroko', 'Jihoafrická republika', 'Keňa', 'Nigérie',
    'Čína', 'Japonsko', 'Jižní Korea', 'Indie', 'Thajsko', 'Vietnam',
    'Indonésie', 'Austrálie', 'Nový Zéland', 'Izrael',
    'Spojené arabské emiráty', 'Saúdská Arábie', 'Kuba',
  ],
  'Města': [
    'Praha', 'Brno', 'Ostrava', 'Plzeň', 'Liberec', 'Olomouc',
    'České Budějovice', 'Hradec Králové', 'Pardubice', 'Zlín', 'Londýn',
    'Paříž', 'Berlín', 'Řím', 'Madrid', 'Vídeň', 'Amsterdam', 'Brusel',
    'Lisabon', 'Athény', 'Moskva', 'Petrohrad', 'Varšava', 'Budapešť',
    'Bratislava', 'Curych', 'Ženeva', 'Milán', 'Benátky', 'Barcelona',
    'New York', 'Los Angeles', 'Chicago', 'Toronto', 'Montreal', 'Tokio',
    'Peking', 'Šanghaj', 'Soul', 'Bangkok', 'Hongkong', 'Singapur',
    'Sydney', 'Dubaj', 'Istanbul', 'Kodaň', 'Stockholm', 'Oslo', 'Helsinki',
    'Dublin', 'Krakov', 'Mnichov', 'Hamburk', 'Frankfurt',
  ],
  'Povolání': [
    'Lékař', 'Zdravotní sestra', 'Učitel', 'Policista', 'Hasič', 'Voják',
    'Právník', 'Soudce', 'Novinář', 'Programátor', 'Inženýr', 'Architekt',
    'Kuchař', 'Číšník', 'Prodavač', 'Řidič', 'Pilot', 'Letuška', 'Zubař',
    'Veterinář', 'Lékárník', 'Účetní', 'Bankéř', 'Manažer', 'Podnikatel',
    'Elektrikář', 'Instalatér', 'Zedník', 'Tesař', 'Malíř pokojů',
    'Truhlář', 'Zahradník', 'Farmář', 'Rybář', 'Myslivec', 'Fotograf',
    'Kadeřník', 'Kosmetička', 'Masér', 'Trenér', 'Sportovec', 'Herec',
    'Zpěvák', 'Hudebník', 'Malíř umělec', 'Sochař', 'Spisovatel', 'Vědec',
    'Astronaut', 'Chemik', 'Fyzik', 'Psycholog', 'Terapeut', 'Recepční',
    'Sekretářka',
  ],
  'Hudební interpreti': [
    'The Beatles', 'Queen', 'ABBA', 'Michael Jackson', 'Madonna',
    'Elvis Presley', 'Beyoncé', 'Rihanna', 'Taylor Swift', 'Ed Sheeran',
    'Adele', 'Coldplay', 'U2', 'Rolling Stones', 'Pink Floyd', 'Nirvana',
    'Metallica', 'AC/DC', 'Guns N\' Roses', 'Bon Jovi', 'Eminem', 'Jay-Z',
    'Kanye West', 'Drake', 'Ariana Grande', 'Justin Bieber', 'Bruno Mars',
    'The Weeknd', 'Billie Eilish', 'Dua Lipa', 'Karel Gott',
    'Helena Vondráčková', 'Lucie Bílá', 'Kabát', 'Chinaski', 'Mig 21',
    'Tomáš Klus', 'Ben Cristovao', 'Marek Ztracený', 'David Koller',
    'Lucie', 'Support Lesbiens', 'Divokej Bill', 'Pokáč', 'Anna K',
    'Ewa Farna', 'Voxel', 'Calin', 'Rytmus', 'Celine Dion',
    'Whitney Houston', 'Freddie Mercury', 'David Bowie', 'Elton John',
  ],
  'Hudební nástroje': [
    'Kytara', 'Elektrická kytara', 'Basová kytara', 'Klavír', 'Housle',
    'Viola', 'Violoncello', 'Kontrabas', 'Bicí', 'Buben', 'Triangl',
    'Xylofon', 'Marimba', 'Flétna', 'Zobcová flétna', 'Příčná flétna',
    'Klarinet', 'Saxofon', 'Trubka', 'Pozoun', 'Tuba', 'Lesní roh',
    'Harmonika', 'Akordeon', 'Varhany', 'Cembalo', 'Harfa', 'Ukulele',
    'Banjo', 'Mandolína', 'Cimbál', 'Dudy', 'Bubínek', 'Conga', 'Bongo',
    'Djembe', 'Tamburína', 'Zvonkohra', 'Syntezátor', 'Keyboard',
    'Foukací harmonika', 'Kastaněty', 'Gong', 'Činely', 'Loutna', 'Citera',
    'Fagot', 'Anglický roh', 'Basklarinet', 'Píšťala',
  ],
  'Dopravní prostředky': [
    'Auto', 'Autobus', 'Vlak', 'Tramvaj', 'Trolejbus', 'Metro', 'Kolo',
    'Motorka', 'Koloběžka', 'Skateboard', 'Loď', 'Jachta', 'Plachetnice',
    'Trajekt', 'Ponorka', 'Letadlo', 'Vrtulník', 'Balon', 'Vzducholoď',
    'Raketa', 'Kamion', 'Dodávka', 'Sanitka', 'Hasičské auto',
    'Policejní auto', 'Traktor', 'Bagr', 'Jeřáb', 'Vysokozdvižný vozík',
    'Kára', 'Kočár', 'Sáně', 'Lyže', 'Vodní skútr', 'Kánoe', 'Kajak',
    'Raftový člun', 'Cyklorikša', 'Segway', 'Elektrokoloběžka',
    'Elektromobil', 'Formule', 'Kabriolet', 'Limuzína', 'Pickup',
    'Terénní vozidlo', 'Sněžný skútr', 'Lanovka', 'Výtah', 'Eskalátor',
  ],
  'Technologie': [
    'Smartphone', 'Tablet', 'Notebook', 'Počítač', 'Klávesnice', 'Myš',
    'Monitor', 'Tiskárna', 'Skener', 'Sluchátka', 'Reproduktor',
    'Mikrofon', 'Webkamera', 'Router', 'Modem', 'Herní konzole',
    'Virtuální realita', 'Chytré hodinky', 'Fitness náramek', 'Powerbanka',
    'Nabíječka', 'USB flash disk', 'Pevný disk', 'SSD disk', 'Cloud',
    'Internet', 'WiFi', 'Bluetooth', 'Aplikace', 'Software',
    'Operační systém', 'Umělá inteligence', 'Robot', 'Dron', '3D tiskárna',
    'Čipová karta', 'Čtečka elektronických knih', 'Projektor', 'Televizor',
    'Set-top box', 'Herní ovladač', 'Grafická karta', 'Procesor',
    'Základní deska', 'Baterie', 'Solární panel', 'Senzor', 'Kamera',
    'Fotoaparát', 'GPS navigace',
  ],
  'Předměty': [
    'Židle', 'Stůl', 'Postel', 'Skříň', 'Polštář', 'Deka', 'Lampa',
    'Zrcadlo', 'Hodiny', 'Kalendář', 'Kniha', 'Tužka', 'Pero', 'Sešit',
    'Nůžky', 'Lepidlo', 'Deštník', 'Klíče', 'Peněženka', 'Batoh', 'Kufr',
    'Brýle', 'Sluneční brýle', 'Náramek', 'Náhrdelník', 'Prsten',
    'Hodinky', 'Opasek', 'Kravata', 'Šátek', 'Čepice', 'Klobouk',
    'Rukavice', 'Šála', 'Boty', 'Ponožky', 'Kartáček na zuby', 'Hřeben',
    'Mýdlo', 'Ručník', 'Talíř', 'Hrnek', 'Sklenice', 'Příbor', 'Hrnec',
    'Pánev', 'Vařečka', 'Košík', 'Vysavač', 'Žehlička',
  ],
};

// Ikony k tématům (jen kosmetické, klidně lze rozšiřovat)
const TOPIC_ICONS = {
  'Filmy': '🎬', 'Seriály': '📺', 'Jídlo': '🍕', 'Nápoje': '🥤',
  'Zvířata': '🐾', 'Slavné osobnosti': '⭐', 'Sporty': '⚽', 'Státy': '🌍',
  'Města': '🏙️', 'Povolání': '💼', 'Hudební interpreti': '🎤',
  'Hudební nástroje': '🎸', 'Dopravní prostředky': '🚗', 'Technologie': '💻',
  'Předměty': '📦',
};
const DEFAULT_ICON = '🗂️';


/* =========================================================================
   2. STORAGE — LocalStorage helpery
   ========================================================================= */

const STORAGE_KEYS = {
  customTopics: 'impostorGame_customTopics',
  settings: 'impostorGame_settings',
};

function loadCustomTopics() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.customTopics);
    return raw ? JSON.parse(raw) : {};
  } catch (e) {
    console.warn('Nepodařilo se načíst vlastní témata:', e);
    return {};
  }
}

function saveCustomTopics(topics) {
  try {
    localStorage.setItem(STORAGE_KEYS.customTopics, JSON.stringify(topics));
  } catch (e) {
    console.warn('Nepodařilo se uložit vlastní témata:', e);
  }
}

function loadSettings() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.settings);
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    return null;
  }
}

function saveSettings() {
  const data = {
    playerCount: state.playerCount,
    playerNames: state.players.map((p) => p.name),
    selectedTopic: state.selectedTopic,
    impostorCount: state.impostorCount,
    showTopicToImpostor: state.showTopicToImpostor,
    randomOrder: state.randomOrder,
  };
  try {
    localStorage.setItem(STORAGE_KEYS.settings, JSON.stringify(data));
  } catch (e) {
    console.warn('Nepodařilo se uložit nastavení:', e);
  }
}


/* =========================================================================
   3. STATE — globální stav aplikace
   ========================================================================= */

const state = {
  playerCount: 4,
  players: [],              // [{ id, name }]
  customTopics: {},         // { "Název": ["slovo", ...] }
  selectedTopic: 'Filmy',
  impostorCount: 1,
  showTopicToImpostor: true,
  randomOrder: true,

  // Běhový stav hry (vygenerováno při "Začít hru")
  revealOrder: [],          // pole indexů do state.players v pořadí odhalování
  currentRevealStep: 0,
  secretWord: '',
  impostorPlayerIds: [],    // id hráčů, kteří jsou impostoři
  startingPlayerId: null,   // id hráče, který jako první popisuje slovo (klidně i impostor)
  isCurrentCardRevealed: false,

  // Editace tématu v modalu
  editingTopicName: null,
};


/* =========================================================================
   4. UTILITY funkce
   ========================================================================= */

function qs(selector, scope = document) {
  return scope.querySelector(selector);
}
function qsa(selector, scope = document) {
  return Array.from(scope.querySelectorAll(selector));
}

/** Fisher-Yates shuffle — vrací novou zamíchanou kopii pole. */
function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function randomItem(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

/** Vrátí sloučený objekt všech témat (vestavěná + vlastní). */
function getAllTopics() {
  return { ...BUILT_IN_TOPICS, ...state.customTopics };
}

function getTopicWords(topicName) {
  const all = getAllTopics();
  return all[topicName] || [];
}

let toastTimeout = null;
function showToast(message) {
  const toast = qs('#toast');
  toast.textContent = message;
  toast.classList.add('is-visible');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toast.classList.remove('is-visible');
  }, 2400);
}

/** Přepnutí aktivní obrazovky s jemnou fade animací. */
function switchScreen(screenId) {
  const screens = qsa('.screen');
  const current = qs('.screen.active');
  const next = qs(`#${screenId}`);
  if (current === next) return;

  if (current) {
    current.classList.remove('active');
  }
  next.classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}


/* =========================================================================
   5. RENDER funkce
   ========================================================================= */

/** Vykreslí pole pro editaci jmen hráčů podle aktuálního state.playerCount. */
function renderPlayerNameInputs() {
  const container = qs('#player-name-list');

  // Zachovej existující jména, pokud počet hráčů roste/klesá
  const existingNames = state.players.map((p) => p.name);
  const newPlayers = [];
  for (let i = 0; i < state.playerCount; i++) {
    newPlayers.push({
      id: i,
      name: existingNames[i] || `Hráč ${i + 1}`,
    });
  }
  state.players = newPlayers;

  container.innerHTML = '';
  state.players.forEach((player, idx) => {
    const item = document.createElement('div');
    item.className = 'player-name-item';
    item.style.animationDelay = `${idx * 0.03}s`;
    item.innerHTML = `
      <span class="player-name-item__number">${idx + 1}</span>
      <input type="text" maxlength="20" value="${escapeHtml(player.name)}" data-player-id="${player.id}" aria-label="Jméno hráče ${idx + 1}" />
    `;
    container.appendChild(item);
  });

  // Naslouchání změnám jmen
  qsa('input', container).forEach((input) => {
    input.addEventListener('input', (e) => {
      const id = Number(e.target.dataset.playerId);
      const player = state.players.find((p) => p.id === id);
      if (player) player.name = e.target.value.trim() || `Hráč ${id + 1}`;
    });
  });
}

/** Vykreslí grid výběru témat (vestavěná + vlastní). */
function renderTopicGrid() {
  const grid = qs('#topic-grid');
  const allTopics = getAllTopics();
  const topicNames = Object.keys(allTopics);

  // Pokud vybrané téma už neexistuje (např. bylo smazáno), vyber první dostupné
  if (!topicNames.includes(state.selectedTopic)) {
    state.selectedTopic = topicNames[0];
  }

  grid.innerHTML = '';
  topicNames.forEach((name, idx) => {
    const isCustom = !!state.customTopics[name];
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'topic-card' + (name === state.selectedTopic ? ' is-selected' : '');
    card.style.animationDelay = `${idx * 0.02}s`;
    card.dataset.topic = name;
    card.innerHTML = `
      ${isCustom ? '<span class="topic-card__custom-badge">Vlastní</span>' : ''}
      <span class="topic-card__icon">${TOPIC_ICONS[name] || DEFAULT_ICON}</span>
      <span class="topic-card__name">${escapeHtml(name)}</span>
      <span class="topic-card__count">${allTopics[name].length} slov</span>
    `;
    card.addEventListener('click', () => {
      state.selectedTopic = name;
      renderTopicGrid();
    });
    grid.appendChild(card);
  });
}

/** Vykreslí seznam vlastních témat v modalu správy témat. */
function renderCustomTopicManagerList() {
  const list = qs('#custom-topic-list');
  const emptyHint = qs('#custom-topic-empty');
  const names = Object.keys(state.customTopics);

  qsa('.custom-topic-item', list).forEach((el) => el.remove());
  emptyHint.style.display = names.length === 0 ? 'block' : 'none';

  names.forEach((name) => {
    const item = document.createElement('div');
    item.className = 'custom-topic-item';
    item.innerHTML = `
      <span class="custom-topic-item__name">${escapeHtml(name)}</span>
      <span class="custom-topic-item__count">${state.customTopics[name].length} slov</span>
      <div class="custom-topic-item__actions">
        <button type="button" class="icon-btn" data-action="copy" title="Kopírovat slova">📋</button>
        <button type="button" class="icon-btn" data-action="edit" title="Upravit">✏️</button>
        <button type="button" class="icon-btn icon-btn--danger" data-action="delete" title="Smazat">🗑️</button>
      </div>
    `;
    item.querySelector('[data-action="copy"]').addEventListener('click', () => {
      copyTextToClipboard(state.customTopics[name].join(', '));
    });
    item.querySelector('[data-action="edit"]').addEventListener('click', () => {
      startEditingTopic(name);
    });
    item.querySelector('[data-action="delete"]').addEventListener('click', () => {
      deleteCustomTopic(name);
    });
    list.appendChild(item);
  });
}

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}


/* =========================================================================
   6. GAME LOGIC
   ========================================================================= */

function changePlayerCount(delta) {
  const next = state.playerCount + delta;
  if (next < 3 || next > 20) return;
  state.playerCount = next;
  qs('#player-count-value').textContent = state.playerCount;
  renderPlayerNameInputs();
  clampImpostorCount();
}

function changeImpostorCount(delta) {
  const next = state.impostorCount + delta;
  if (next < 1 || next > 3) return;
  state.impostorCount = next;
  clampImpostorCount(true);
}

/** Impostorů musí být vždy alespoň o 2 méně než hráčů. */
function clampImpostorCount(forceUpdateDisplay) {
  const maxAllowed = Math.max(1, Math.min(3, state.playerCount - 2));
  if (state.impostorCount > maxAllowed) {
    state.impostorCount = maxAllowed;
  }
  if (forceUpdateDisplay || true) {
    qs('#impostor-count-value').textContent = state.impostorCount;
  }
}

function shufflePlayersManually() {
  state.players = shuffleArray(state.players);
  renderPlayerNameInputs();
  showToast('Hráči byli zamícháni 🔀');
}

/** Validace a spuštění hry. */
function startGame() {
  const errorEl = qs('#setup-error');
  errorEl.textContent = '';

  // Validace: jména nesmí být prázdná (fallback už zajišťuje input listener)
  if (state.players.length < 3) {
    errorEl.textContent = 'Hra vyžaduje alespoň 3 hráče.';
    return;
  }
  if (!state.selectedTopic || getTopicWords(state.selectedTopic).length === 0) {
    errorEl.textContent = 'Vyber prosím téma s alespoň jedním slovem.';
    return;
  }
  clampImpostorCount();
  if (state.impostorCount >= state.players.length) {
    errorEl.textContent = 'Příliš mnoho impostorů na tento počet hráčů.';
    return;
  }

  // Ulož nastavení pro příště
  saveSettings();

  // Vyber náhodné slovo z tématu
  const words = getTopicWords(state.selectedTopic);
  state.secretWord = randomItem(words);

  // Vyber náhodné impostory
  const shuffledIds = shuffleArray(state.players.map((p) => p.id));
  state.impostorPlayerIds = shuffledIds.slice(0, state.impostorCount);

  // Pořadí odhalování
  let order = state.players.map((p) => p.id);
  if (state.randomOrder) {
    order = shuffleArray(order);
  }
  state.revealOrder = order;
  state.currentRevealStep = 0;
  state.isCurrentCardRevealed = false;

  // Vyber náhodně hráče, který bude popisovat slovo jako první —
  // úplně nezávisle na tom, jestli je to Impostor, nebo ne.
  state.startingPlayerId = randomItem(state.players.map((p) => p.id));

  switchScreen('screen-reveal');
  renderRevealStep();
}

function getPlayerById(id) {
  return state.players.find((p) => p.id === id);
}

/** Vykreslí aktuální krok odhalování (jméno hráče na řadě + reset karty). */
function renderRevealStep() {
  const total = state.revealOrder.length;
  const step = state.currentRevealStep;
  const playerId = state.revealOrder[step];
  const player = getPlayerById(playerId);

  qs('#reveal-progress-text').textContent = `Hráč ${step + 1} / ${total}`;
  qs('#reveal-progress-fill').style.width = `${((step) / total) * 100}%`;
  qs('#reveal-player-name').textContent = player.name;

  // Obrazovka MUSÍ být prázdná — skryjeme kartu, ukážeme jen čekací stav
  qs('#reveal-card-wrap').classList.add('is-hidden');
  qs('#reveal-waiting').classList.remove('is-hidden');

  // Vyčistíme obsah karty, aby v DOMu nezůstalo předchozí slovo
  qs('#role-word').textContent = '—';
  qs('#role-topic-normal').textContent = '—';
  qs('#role-topic-impostor').textContent = '—';
  state.isCurrentCardRevealed = false;
}

/** Zobrazí kartu s rolí aktuálního hráče. */
function showCurrentPlayerRole() {
  const playerId = state.revealOrder[state.currentRevealStep];
  const isImpostor = state.impostorPlayerIds.includes(playerId);

  const normalFace = qs('#role-card-normal');
  const impostorFace = qs('#role-card-impostor');

  if (isImpostor) {
    normalFace.classList.add('is-hidden');
    impostorFace.classList.remove('is-hidden');

    const topicLabel = qs('#role-topic-impostor-label');
    const topicValue = qs('#role-topic-impostor');
    if (state.showTopicToImpostor) {
      topicLabel.classList.remove('is-hidden');
      topicValue.classList.remove('is-hidden');
      topicValue.textContent = state.selectedTopic;
    } else {
      topicLabel.classList.add('is-hidden');
      topicValue.classList.add('is-hidden');
    }
  } else {
    impostorFace.classList.add('is-hidden');
    normalFace.classList.remove('is-hidden');
    qs('#role-topic-normal').textContent = state.selectedTopic;
    qs('#role-word').textContent = state.secretWord;
  }

  qs('#reveal-waiting').classList.add('is-hidden');
  qs('#reveal-card-wrap').classList.remove('is-hidden');
  state.isCurrentCardRevealed = true;

  // Restart CSS animace karty
  const card = qs('#role-card');
  card.style.animation = 'none';
  // eslint-disable-next-line no-unused-expressions
  card.offsetHeight; // force reflow
  card.style.animation = '';
}

/** Skryje kartu a přejde na dalšího hráče, nebo na finální obrazovku. */
function hideCardAndAdvance() {
  state.currentRevealStep += 1;

  if (state.currentRevealStep >= state.revealOrder.length) {
    qs('#reveal-progress-fill').style.width = '100%';
    showFinalScreen();
    return;
  }

  renderRevealStep();
}

function showFinalScreen() {
  // Kdo popisuje slovo jako první (může to být klidně i Impostor)
  const startingPlayer = getPlayerById(state.startingPlayerId);
  qs('#final-starter-name').textContent = startingPlayer ? startingPlayer.name : '—';

  // Připrav data pro volitelné "Zobrazit odpověď"
  qs('#answer-topic').textContent = state.selectedTopic;
  qs('#answer-word').textContent = state.secretWord;
  const impostorNames = state.impostorPlayerIds
    .map((id) => getPlayerById(id).name)
    .join(', ');
  qs('#answer-impostors').textContent = impostorNames;
  qs('#answer-reveal').classList.add('is-hidden');

  switchScreen('screen-final');
}

/** Reset zpět na obrazovku nastavení (zachová poslední nastavení hráčů/tématu). */
function resetToSetup() {
  state.currentRevealStep = 0;
  state.secretWord = '';
  state.impostorPlayerIds = [];
  state.revealOrder = [];
  state.startingPlayerId = null;
  switchScreen('screen-setup');
}


/* =========================================================================
   7. THEME MANAGER — vlastní témata, import/export
   ========================================================================= */

function openThemeManager() {
  resetThemeForm();
  renderCustomTopicManagerList();
  qs('#theme-modal').classList.remove('is-hidden');
}

function closeThemeManager() {
  qs('#theme-modal').classList.add('is-hidden');
  resetThemeForm();
}

function resetThemeForm() {
  state.editingTopicName = null;
  qs('#theme-form-title').textContent = 'Přidat nové téma';
  qs('#theme-name-input').value = '';
  qs('#theme-words-input').value = '';
  qs('#btn-save-theme').textContent = 'Uložit téma';
  qs('#btn-cancel-edit-theme').classList.add('is-hidden');
  qs('#theme-name-input').disabled = false;
}

function startEditingTopic(name) {
  state.editingTopicName = name;
  qs('#theme-form-title').textContent = `Upravit téma: ${name}`;
  qs('#theme-name-input').value = name;
  qs('#theme-name-input').disabled = true; // název při editaci neměníme (kvůli odkazům)
  qs('#theme-words-input').value = state.customTopics[name].join(', ');
  qs('#btn-save-theme').textContent = 'Uložit změny';
  qs('#btn-cancel-edit-theme').classList.remove('is-hidden');
  qs('#theme-words-input').focus();
}

function parseWordsInput(raw) {
  return raw
    .split(/[,\n]/)
    .map((w) => w.trim())
    .filter((w) => w.length > 0)
    // odstranění duplicit
    .filter((w, idx, arr) => arr.indexOf(w) === idx);
}

function handleThemeFormSubmit(e) {
  e.preventDefault();
  const nameInput = qs('#theme-name-input');
  const wordsInput = qs('#theme-words-input');
  const name = nameInput.value.trim();
  const words = parseWordsInput(wordsInput.value);

  if (!name) {
    showToast('Zadej název tématu.');
    return;
  }
  if (words.length < 4) {
    showToast('Přidej alespoň 4 slova.');
    return;
  }
  if (!state.editingTopicName && BUILT_IN_TOPICS[name]) {
    showToast('Toto jméno je již použité vestavěným tématem.');
    return;
  }
  if (!state.editingTopicName && state.customTopics[name]) {
    showToast('Téma s tímto názvem už existuje.');
    return;
  }

  const targetName = state.editingTopicName || name;
  state.customTopics[targetName] = words;
  saveCustomTopics(state.customTopics);

  showToast(state.editingTopicName ? 'Téma bylo upraveno ✅' : 'Téma bylo přidáno ✅');
  resetThemeForm();
  renderCustomTopicManagerList();
  renderTopicGrid();
}

function deleteCustomTopic(name) {
  delete state.customTopics[name];
  saveCustomTopics(state.customTopics);
  if (state.selectedTopic === name) {
    const remaining = Object.keys(getAllTopics());
    state.selectedTopic = remaining[0];
  }
  renderCustomTopicManagerList();
  renderTopicGrid();
  showToast('Téma bylo smazáno 🗑️');
}

function copyTextToClipboard(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(
      () => showToast('Zkopírováno do schránky 📋'),
      () => fallbackCopy(text)
    );
  } else {
    fallbackCopy(text);
  }
}

function fallbackCopy(text) {
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.select();
  try {
    document.execCommand('copy');
    showToast('Zkopírováno do schránky 📋');
  } catch (e) {
    showToast('Kopírování se nezdařilo.');
  }
  document.body.removeChild(textarea);
}

function copySelectedTopic() {
  const words = getTopicWords(state.selectedTopic);
  if (!words.length) return;
  copyTextToClipboard(`${state.selectedTopic}: ${words.join(', ')}`);
}

function exportTopicsToJson() {
  const names = Object.keys(state.customTopics);
  if (names.length === 0) {
    showToast('Nemáš žádná vlastní témata k exportu.');
    return;
  }
  const dataStr = JSON.stringify(state.customTopics, null, 2);
  const blob = new Blob([dataStr], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'impostor-temata.json';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
  showToast('Témata byla exportována ⬇️');
}

function triggerImportDialog() {
  qs('#import-file-input').click();
}

function handleImportFile(e) {
  const file = e.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = (evt) => {
    try {
      const parsed = JSON.parse(evt.target.result);
      if (typeof parsed !== 'object' || Array.isArray(parsed) || parsed === null) {
        throw new Error('Neplatný formát JSON.');
      }
      let importedCount = 0;
      Object.entries(parsed).forEach(([name, words]) => {
        if (!Array.isArray(words)) return;
        const cleanWords = words.map(String).map((w) => w.trim()).filter(Boolean);
        if (cleanWords.length < 2) return;
        state.customTopics[name] = cleanWords;
        importedCount += 1;
      });

      if (importedCount === 0) {
        showToast('V souboru nebyla nalezena žádná platná témata.');
        return;
      }

      saveCustomTopics(state.customTopics);
      renderCustomTopicManagerList();
      renderTopicGrid();
      showToast(`Importováno témat: ${importedCount} ✅`);
    } catch (err) {
      showToast('Nepodařilo se načíst soubor JSON.');
      console.error(err);
    } finally {
      e.target.value = '';
    }
  };
  reader.readAsText(file);
}


/* =========================================================================
   8. EVENT LISTENERS
   ========================================================================= */

function bindEvents() {
  // --- Setup: počet hráčů ---
  qs('#btn-players-minus').addEventListener('click', () => changePlayerCount(-1));
  qs('#btn-players-plus').addEventListener('click', () => changePlayerCount(1));

  // --- Setup: zamíchat hráče ---
  qs('#btn-shuffle-players').addEventListener('click', shufflePlayersManually);

  // --- Setup: téma ---
  qs('#btn-copy-topic').addEventListener('click', copySelectedTopic);
  qs('#btn-open-theme-manager').addEventListener('click', openThemeManager);

  // --- Setup: nastavení hry ---
  qs('#btn-impostors-minus').addEventListener('click', () => changeImpostorCount(-1));
  qs('#btn-impostors-plus').addEventListener('click', () => changeImpostorCount(1));
  qs('#toggle-show-topic').addEventListener('change', (e) => {
    state.showTopicToImpostor = e.target.checked;
  });
  qs('#toggle-random-order').addEventListener('change', (e) => {
    state.randomOrder = e.target.checked;
  });

  // --- Setup: start hry ---
  qs('#btn-start-game').addEventListener('click', startGame);

  // --- Reveal screen ---
  qs('#btn-show-role').addEventListener('click', showCurrentPlayerRole);
  qs('#btn-hide-role').addEventListener('click', hideCardAndAdvance);

  // --- Final screen ---
  qs('#btn-new-game').addEventListener('click', resetToSetup);
  qs('#btn-reveal-answer').addEventListener('click', () => {
    qs('#answer-reveal').classList.toggle('is-hidden');
  });

  // --- Theme manager modal ---
  qs('#btn-close-theme-manager').addEventListener('click', closeThemeManager);
  qs('#theme-modal').addEventListener('click', (e) => {
    if (e.target.id === 'theme-modal') closeThemeManager();
  });
  qs('#theme-form').addEventListener('submit', handleThemeFormSubmit);
  qs('#btn-cancel-edit-theme').addEventListener('click', resetThemeForm);
  qs('#btn-export-topics').addEventListener('click', exportTopicsToJson);
  qs('#btn-import-topics').addEventListener('click', triggerImportDialog);
  qs('#import-file-input').addEventListener('change', handleImportFile);

  // Zavření modalu klávesou Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !qs('#theme-modal').classList.contains('is-hidden')) {
      closeThemeManager();
    }
  });
}


/* =========================================================================
   9. INIT
   ========================================================================= */

function applyStoredSettings() {
  const saved = loadSettings();
  if (!saved) return;

  if (saved.playerCount >= 3 && saved.playerCount <= 20) {
    state.playerCount = saved.playerCount;
  }
  if (Array.isArray(saved.playerNames)) {
    state.players = saved.playerNames.map((name, idx) => ({ id: idx, name }));
  }
  if (typeof saved.selectedTopic === 'string') {
    state.selectedTopic = saved.selectedTopic;
  }
  if (typeof saved.impostorCount === 'number') {
    state.impostorCount = saved.impostorCount;
  }
  if (typeof saved.showTopicToImpostor === 'boolean') {
    state.showTopicToImpostor = saved.showTopicToImpostor;
  }
  if (typeof saved.randomOrder === 'boolean') {
    state.randomOrder = saved.randomOrder;
  }
}

function initApp() {
  state.customTopics = loadCustomTopics();
  applyStoredSettings();

  // Promítnutí načteného stavu do UI ovládacích prvků
  qs('#player-count-value').textContent = state.playerCount;
  qs('#impostor-count-value').textContent = state.impostorCount;
  qs('#toggle-show-topic').checked = state.showTopicToImpostor;
  qs('#toggle-random-order').checked = state.randomOrder;

  clampImpostorCount();
  renderPlayerNameInputs();
  renderTopicGrid();
  bindEvents();
}

document.addEventListener('DOMContentLoaded', initApp);
