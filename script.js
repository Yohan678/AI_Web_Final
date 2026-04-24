lucide.createIcons();

// 대규모 샘플 데이터 (총 85개)
const SEARCH_DATABASE = [
  // 축구
  { id: 1, name: "Erling Haaland", category: "Soccer", type: "player", team: "Man City" },
  { id: 2, name: "Lionel Messi", category: "Soccer", type: "player", team: "Inter Miami" },
  { id: 3, name: "Cristiano Ronaldo", category: "Soccer", type: "player", team: "Al Nassr" },
  { id: 4, name: "Kylian Mbappe", category: "Soccer", type: "player", team: "PSG" },
  { id: 5, name: "Kevin De Bruyne", category: "Soccer", type: "player", team: "Man City" },
  { id: 6, name: "Mohamed Salah", category: "Soccer", type: "player", team: "Liverpool" },
  { id: 7, name: "Jude Bellingham", category: "Soccer", type: "player", team: "Real Madrid" },
  { id: 8, name: "Vinicius Junior", category: "Soccer", type: "player", team: "Real Madrid" },
  { id: 9, name: "Harry Kane", category: "Soccer", type: "player", team: "Bayern Munich" },
  { id: 10, name: "Son Heung-min", category: "Soccer", type: "player", team: "Tottenham" },
  { id: 11, name: "Lee Kang-in", category: "Soccer", type: "player", team: "PSG" },
  { id: 12, name: "Kim Min-jae", category: "Soccer", type: "player", team: "Bayern Munich" },
  { id: 13, name: "Martin Odegaard", category: "Soccer", type: "player", team: "Arsenal" },
  { id: 14, name: "Bukayo Saka", category: "Soccer", type: "player", team: "Arsenal" },
  { id: 15, name: "Phil Foden", category: "Soccer", type: "player", team: "Man City" },
  { id: 16, name: "Virgil van Dijk", category: "Soccer", type: "player", team: "Liverpool" },
  { id: 17, name: "Manchester City", category: "Soccer", type: "team", team: "Premier League" },
  { id: 18, name: "Real Madrid", category: "Soccer", type: "team", team: "La Liga" },
  { id: 19, name: "Arsenal", category: "Soccer", type: "team", team: "Premier League" },
  { id: 20, name: "Liverpool", category: "Soccer", type: "team", team: "Premier League" },
  { id: 21, name: "Bayern Munich", category: "Soccer", type: "team", team: "Bundesliga" },
  { id: 22, name: "Paris Saint-Germain", category: "Soccer", type: "team", team: "Ligue 1" },
  { id: 23, name: "Tottenham Hotspur", category: "Soccer", type: "team", team: "Premier League" },
  { id: 24, name: "Inter Miami CF", category: "Soccer", type: "team", team: "MLS" },
  { id: 25, name: "Al Nassr", category: "Soccer", type: "team", team: "Saudi Pro League" },

  // 농구
  { id: 26, name: "Luka Doncic", category: "Basketball", type: "player", team: "Mavericks" },
  { id: 27, name: "LeBron James", category: "Basketball", type: "player", team: "Lakers" },
  { id: 28, name: "Stephen Curry", category: "Basketball", type: "player", team: "Warriors" },
  { id: 29, name: "Nikola Jokic", category: "Basketball", type: "player", team: "Nuggets" },
  { id: 30, name: "Giannis Antetokounmpo", category: "Basketball", type: "player", team: "Bucks" },
  { id: 31, name: "Kevin Durant", category: "Basketball", type: "player", team: "Suns" },
  { id: 32, name: "Jayson Tatum", category: "Basketball", type: "player", team: "Celtics" },
  { id: 33, name: "Joel Embiid", category: "Basketball", type: "player", team: "76ers" },
  { id: 34, name: "Shai Gilgeous-Alexander", category: "Basketball", type: "player", team: "Thunder" },
  { id: 35, name: "Victor Wembanyama", category: "Basketball", type: "player", team: "Spurs" },
  { id: 36, name: "Anthony Edwards", category: "Basketball", type: "player", team: "Timberwolves" },
  { id: 37, name: "Devin Booker", category: "Basketball", type: "player", team: "Suns" },
  { id: 38, name: "Jalen Brunson", category: "Basketball", type: "player", team: "Knicks" },
  { id: 39, name: "Anthony Davis", category: "Basketball", type: "player", team: "Lakers" },
  { id: 40, name: "Los Angeles Lakers", category: "Basketball", type: "team", team: "NBA" },
  { id: 41, name: "Golden State Warriors", category: "Basketball", type: "team", team: "NBA" },
  { id: 42, name: "Boston Celtics", category: "Basketball", type: "team", team: "NBA" },
  { id: 43, name: "Denver Nuggets", category: "Basketball", type: "team", team: "NBA" },
  { id: 44, name: "Dallas Mavericks", category: "Basketball", type: "team", team: "NBA" },
  { id: 45, name: "New York Knicks", category: "Basketball", type: "team", team: "NBA" },
  { id: 46, name: "Miami Heat", category: "Basketball", type: "team", team: "NBA" },
  { id: 47, name: "Phoenix Suns", category: "Basketball", type: "team", team: "NBA" },

  // 테니스
  { id: 48, name: "Carlos Alcaraz", category: "Tennis", type: "player", team: "ATP" },
  { id: 49, name: "Novak Djokovic", category: "Tennis", type: "player", team: "ATP" },
  { id: 50, name: "Jannik Sinner", category: "Tennis", type: "player", team: "ATP" },
  { id: 51, name: "Rafael Nadal", category: "Tennis", type: "player", team: "ATP" },
  { id: 52, name: "Daniil Medvedev", category: "Tennis", type: "player", team: "ATP" },
  { id: 53, name: "Alexander Zverev", category: "Tennis", type: "player", team: "ATP" },
  { id: 54, name: "Holger Rune", category: "Tennis", type: "player", team: "ATP" },
  { id: 55, name: "Casper Ruud", category: "Tennis", type: "player", team: "ATP" },
  { id: 56, name: "Stefanos Tsitsipas", category: "Tennis", type: "player", team: "ATP" },
  { id: 57, name: "Andrey Rublev", category: "Tennis", type: "player", team: "ATP" },
  { id: 58, name: "Taylor Fritz", category: "Tennis", type: "player", team: "ATP" },
  { id: 59, name: "Ben Shelton", category: "Tennis", type: "player", team: "ATP" },
  { id: 60, name: "Grigor Dimitrov", category: "Tennis", type: "player", team: "ATP" },
  { id: 61, name: "Kei Nishikori", category: "Tennis", type: "player", team: "ATP" },
  { id: 62, name: "Kwon Soon-woo", category: "Tennis", type: "player", team: "ATP" },

  // 야구
  { id: 63, name: "Shohei Ohtani", category: "Baseball", type: "player", team: "Dodgers" },
  { id: 64, name: "Aaron Judge", category: "Baseball", type: "player", team: "Yankees" },
  { id: 65, name: "Mike Trout", category: "Baseball", type: "player", team: "Angels" },
  { id: 66, name: "Mookie Betts", category: "Baseball", type: "player", team: "Dodgers" },
  { id: 67, name: "Ronald Acuña Jr.", category: "Baseball", type: "player", team: "Braves" },
  { id: 68, name: "Freddie Freeman", category: "Baseball", type: "player", team: "Dodgers" },
  { id: 69, name: "Bryce Harper", category: "Baseball", type: "player", team: "Phillies" },
  { id: 70, name: "Juan Soto", category: "Baseball", type: "player", team: "Yankees" },
  { id: 71, name: "Yoshinobu Yamamoto", category: "Baseball", type: "player", team: "Dodgers" },
  { id: 72, name: "Ha-Seong Kim", category: "Baseball", type: "player", team: "Padres" },
  { id: 73, name: "Jung Hoo Lee", category: "Baseball", type: "player", team: "Giants" },
  { id: 74, name: "Yu Darvish", category: "Baseball", type: "player", team: "Padres" },
  { id: 75, name: "Gerrit Cole", category: "Baseball", type: "player", team: "Yankees" },
  { id: 76, name: "Corey Seager", category: "Baseball", type: "player", team: "Rangers" },
  { id: 77, name: "Yordan Alvarez", category: "Baseball", type: "player", team: "Astros" },
  { id: 78, name: "Los Angeles Dodgers", category: "Baseball", type: "team", team: "MLB" },
  { id: 79, name: "New York Yankees", category: "Baseball", type: "team", team: "MLB" },
  { id: 80, name: "Atlanta Braves", category: "Baseball", type: "team", team: "MLB" },
  { id: 81, name: "Houston Astros", category: "Baseball", type: "team", team: "MLB" },
  { id: 82, name: "Philadelphia Phillies", category: "Baseball", type: "team", team: "MLB" },
  { id: 83, name: "Texas Rangers", category: "Baseball", type: "team", team: "MLB" },
  { id: 84, name: "San Diego Padres", category: "Baseball", type: "team", team: "MLB" },
  { id: 85, name: "San Francisco Giants", category: "Baseball", type: "team", team: "MLB" }
];

let query = '';
let currentCategory = 'All Sports';
let suggestions = [];

// DOM Elements
const homeView = document.getElementById('home-view');
const searchInput = document.getElementById('search-input');
const searchDropdown = document.getElementById('search-dropdown');
const suggestionsList = document.getElementById('suggestions-list');
const categoryButtons = document.querySelectorAll('.cat-btn');
const dropdownCategoryLabel = document.getElementById('dropdown-category');
const searchContainer = document.getElementById('search-container');
const btnRandom = document.getElementById('btn-random');

const playerView = document.getElementById('player-view');
const btnBack = document.getElementById('btn-back');
const pvName = document.getElementById('pv-name');
const pvCategory = document.getElementById('pv-category');
const pvTeam = document.getElementById('pv-team');
const pvImage = document.getElementById('pv-image');
const pvStats = document.getElementById('pv-stats');

function updateSuggestions() {
  if (query.trim().length > 0) {
    suggestions = SEARCH_DATABASE.filter(item => {
      const matchesQuery = item.name.toLowerCase().includes(query.toLowerCase());
      const matchesCategory = currentCategory === 'All Sports' || item.category.toLowerCase().includes(currentCategory.toLowerCase());
      return matchesQuery && matchesCategory && item.type === 'player';
    });
    renderDropdown();
    searchDropdown.classList.remove('hidden');
  } else {
    suggestions = [];
    searchDropdown.classList.add('hidden');
  }
}

function renderDropdown() {
  dropdownCategoryLabel.textContent = currentCategory;
  suggestionsList.innerHTML = '';

  if (suggestions.length > 0) {
    suggestions.forEach(item => {
      const btn = document.createElement('button');
      btn.className = "w-full text-left px-4 py-3 hover:bg-blue-50 transition-colors flex items-center justify-between group border-b border-slate-50 last:border-0";
      btn.innerHTML = `
        <div class="flex flex-col">
          <span class="text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors">${item.name}</span>
          <span class="text-[10px] uppercase font-bold tracking-wider text-slate-400">${item.team} • ${item.category}</span>
        </div>
        <i data-lucide="arrow-up-right" class="w-4 h-4 text-slate-300 group-hover:text-blue-400 transition-all shrink-0 ml-4"></i>
      `;
      btn.addEventListener('click', () => openPlayerProfile(item.id));
      suggestionsList.appendChild(btn);
    });
    lucide.createIcons();
  } else {
    suggestionsList.innerHTML = `<div class="px-4 py-3 text-sm text-slate-400 font-medium italic">No results found</div>`;
  }
}

searchInput.addEventListener('input', (e) => { query = e.target.value; updateSuggestions(); });
searchInput.addEventListener('focus', () => { if (query.trim().length > 0) searchDropdown.classList.remove('hidden'); });
document.addEventListener('mousedown', (e) => { if (!searchContainer.contains(e.target)) searchDropdown.classList.add('hidden'); });

categoryButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    categoryButtons.forEach(b => { b.classList.remove('active', 'bg-blue-600', 'text-white'); b.classList.add('bg-white', 'text-slate-400'); });
    currentCategory = btn.getAttribute('data-category');
    btn.classList.remove('bg-white', 'text-slate-400');
    btn.classList.add('active', 'bg-blue-600', 'text-white');
    updateSuggestions();
  });
});

btnRandom.addEventListener('click', () => {
  const players = SEARCH_DATABASE.filter(item => item.type === 'player');
  const randomPlayer = players[Math.floor(Math.random() * players.length)];
  if (randomPlayer) openPlayerProfile(randomPlayer.id);
});

btnBack.addEventListener('click', () => {
  playerView.classList.add('hidden');
  homeView.classList.remove('hidden');
  searchInput.value = '';
  query = '';
  updateSuggestions();
});

// 프로필 뷰 전환 및 스탯 표시
window.openPlayerProfile = function(playerId) {
  const player = SEARCH_DATABASE.find(p => p.id === playerId);
  if (!player) return;

  pvName.textContent = player.name;
  pvCategory.textContent = player.category;
  pvTeam.textContent = player.team;
  
  const encodedName = encodeURIComponent(player.name);
  pvImage.src = `https://ui-avatars.com/api/?name=${encodedName}&background=random&color=fff&size=256&bold=true`;

  let statsHtml = '';
  const generateStatBox = (label, value, isHighlight = false) => `
    <div class="bg-white p-4 border border-slate-200 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
      <div class="font-sans text-[10px] font-bold text-slate-400 mb-1 tracking-widest">${label}</div>
      <div class="font-lexend text-2xl font-bold ${isHighlight ? 'text-blue-600' : 'text-slate-900'}">${value}</div>
    </div>
  `;

  if (player.category === 'Soccer') {
    statsHtml = generateStatBox('GOALS', Math.floor(Math.random() * 30) + 10, true) +
                generateStatBox('ASSISTS', Math.floor(Math.random() * 20) + 5) +
                generateStatBox('xG', (Math.random() * 25 + 10).toFixed(1)) +
                generateStatBox('PASS %', (Math.random() * 15 + 80).toFixed(1) + '%');
  } else if (player.category === 'Basketball') {
    statsHtml = generateStatBox('PPG', (Math.random() * 15 + 20).toFixed(1), true) +
                generateStatBox('APG', (Math.random() * 8 + 4).toFixed(1)) +
                generateStatBox('RPG', (Math.random() * 10 + 4).toFixed(1)) +
                generateStatBox('PER', (Math.random() * 10 + 20).toFixed(1));
  } else if (player.category === 'Baseball') {
    statsHtml = generateStatBox('AVG', '.' + Math.floor(Math.random() * 100 + 250), true) +
                generateStatBox('HR', Math.floor(Math.random() * 40) + 10) +
                generateStatBox('RBI', Math.floor(Math.random() * 80) + 40) +
                generateStatBox('OPS', '.' + Math.floor(Math.random() * 300 + 700));
  } else {
    statsHtml = generateStatBox('WIN %', (Math.random() * 20 + 70).toFixed(1) + '%', true) +
                generateStatBox('TITLES', Math.floor(Math.random() * 10) + 1) +
                generateStatBox('RANK', '#' + (Math.floor(Math.random() * 5) + 1)) +
                generateStatBox('POINTS', Math.floor(Math.random() * 5000) + 3000);
  }

  pvStats.innerHTML = statsHtml;

  searchDropdown.classList.add('hidden');
  homeView.classList.add('hidden');
  playerView.classList.remove('hidden');
  
  window.scrollTo(0, 0);
};