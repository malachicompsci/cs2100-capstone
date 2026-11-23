let recentSearches = [];
const MAX_RECENT = 6;

const artistInput = document.getElementById('artistInput');
const songInput = document.getElementById('songInput');
const searchBtn = document.getElementById('searchBtn');
const recentSearchesEl = document.getElementById('recentSearches');
const placeholder = document.getElementById('placeholder');
const lyricsContent = document.getElementById('lyricsContent');
const songTitleEl = document.getElementById('songTitle');
const songArtistEl = document.getElementById('songArtist');
const lyricsTextEl = document.getElementById('lyricsText');
const errorMsg = document.getElementById('errorMsg');
const themeToggle = document.getElementById('themeToggle');
const themeSelect = document.getElementById('themeSelect');
const fontRange = document.getElementById('fontRange');
const fontValue = document.getElementById('fontValue');
const lineHeightRange = document.getElementById('lineHeightRange');
const lineHeightValue = document.getElementById('lineHeightValue');

async function searchLyrics(artist, song) {
  errorMsg.textContent = '';
  lyricsContent.style.display = 'none';
  placeholder.style.display = 'flex';
  placeholder.textContent = 'Loading…';

  try {
    const url = `https://api.lyrics.ovh/v1/${encodeURIComponent(artist)}/${encodeURIComponent(song)}`;
    const res = await fetch(url);
    if (!res.ok) throw new Error('Lyrics not found for that song.');
    const data = await res.json();

    placeholder.style.display = 'none';
    lyricsContent.style.display = 'block';
    songTitleEl.textContent = data.title;
    songArtistEl.textContent = data.artist;
    lyricsTextEl.textContent = data.lyrics;
    addToRecent(artist, song);
  } catch (err) {
    placeholder.style.display = 'none';
    errorMsg.textContent = err.message;
  }
}

function addToRecent(artist, song) {
  const label = `${artist} – ${song}`;
  recentSearches = recentSearches.filter(s => s !== label);
  recentSearches.unshift(label);
  if (recentSearches.length > MAX_RECENT) recentSearches.pop();
  renderRecent();
}

function renderRecent() {
  recentSearchesEl.innerHTML = '';
  recentSearches.forEach(label => {
    const chip = document.createElement('span');
    chip.className = 'recent-chip';
    chip.textContent = label;
    chip.addEventListener('click', () => {
      const [artist, ...rest] = label.split(' – ');
      const song = rest.join(' – ');
      artistInput.value = artist;
      songInput.value = song;
      searchLyrics(artist, song);
    });
    recentSearchesEl.appendChild(chip);
  });
}

searchBtn.addEventListener('click', () => {
  const artist = artistInput.value.trim();
  const song = songInput.value.trim();
  if (artist && song) searchLyrics(artist, song);
});

[artistInput, songInput].forEach(input => {
  input.addEventListener('keydown', e => {
    if (e.key === 'Enter') searchBtn.click();
  });
});

function setTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  themeSelect.value = theme;
  themeToggle.textContent = theme === 'dark' ? '☀️' : '🌙';
}

themeToggle.addEventListener('click', () => {
  const current = document.documentElement.getAttribute('data-theme');
  setTheme(current === 'dark' ? 'light' : 'dark');
});

themeSelect.addEventListener('change', e => setTheme(e.target.value));

fontRange.addEventListener('input', () => {
  const val = fontRange.value;
  document.documentElement.style.setProperty('--font-size', val + 'px');
  fontValue.textContent = val + 'px';
});

lineHeightRange.addEventListener('input', () => {
  const val = lineHeightRange.value;
  document.documentElement.style.setProperty('--line-height', val);
  lineHeightValue.textContent = val;
});

setTheme('light');