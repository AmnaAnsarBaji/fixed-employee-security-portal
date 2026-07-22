const debugInfo = {
  consoleNote: "Debug mode disabled"
};

function renderHealthFeed() {
  const params = new URLSearchParams(location.search);
  const feed = params.get('feed') || 'All systems nominal';

  // Prevent XSS
  const span = document.createElement('span');
  span.className = 'text-emerald-600';
  span.textContent = feed;

  document.body.appendChild(span);
}

const GIT_HISTORY = [
  "Initial Portal",
  "Added employee directory",
  "Implemented reports",
  "Patch management",
  "Dashboard updates",
  "UI improvements",
  "Bug fixes",
  "Release candidate"
];

function renderGitHistory() {
  const list = document.getElementById('gitHistory');
  if (!list) return;

  list.innerHTML = GIT_HISTORY.map(item =>
    `<li class="flex items-center gap-2">
      <span class="w-2 h-2 rounded-full bg-emerald-500"></span>
      <span>${item}</span>
    </li>`
  ).join('');
}

// Debug logging removed for production