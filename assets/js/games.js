// assets/js/games.js - enhanced version

const GAMES_DB = {
    discover: [
        { id: 1, title: 'stellaris', developer: 'paradox', tags: ['strategy', 'sci-fi'], rating: 4.5, image: '' },
        { id: 2, title: 'hollow knight', developer: 'team cherry', tags: ['action', 'metroidvania'], rating: 4.8, image: '' },
        { id: 3, title: 'disco elysium', developer: 'za/um', tags: ['rpg', 'detective'], rating: 4.9, image: '' },
        { id: 4, title: "baldur's gate 3", developer: 'larian', tags: ['rpg', 'fantasy'], rating: 4.9, image: '' },
        { id: 5, title: 'factorio', developer: 'wube', tags: ['strategy', 'automation'], rating: 4.7, image: '' },
        { id: 6, title: 'hades', developer: 'supergiant', tags: ['action', 'roguelike'], rating: 4.8, image: '' },
        { id: 7, title: 'cyberpunk 2077', developer: 'cdpr', tags: ['rpg', 'open world'], rating: 4.2, image: '' },
        { id: 8, title: 'elden ring', developer: 'fromsoftware', tags: ['action', 'rpg'], rating: 4.9, image: '' },
        { id: 9, title: 'rimworld', developer: 'ludeon', tags: ['strategy', 'simulation'], rating: 4.6, image: '' },
        { id: 10, title: 'satisfactory', developer: 'coffee stain', tags: ['strategy', 'automation'], rating: 4.5, image: '' }
    ],
    
    library: [
        { id: 1, title: 'cyberpunk 2077', developer: 'cdpr', status: 'installed', lastPlayed: '2 days ago', playtime: '124h' },
        { id: 2, title: 'elden ring', developer: 'fromsoftware', status: 'ready', lastPlayed: '1 week ago', playtime: '89h' },
        { id: 3, title: 'factorio', developer: 'wube', status: 'updated', lastPlayed: 'yesterday', playtime: '342h' },
        { id: 4, title: 'rimworld', developer: 'ludeon', status: 'modded', lastPlayed: '3 hours ago', playtime: '567h' },
        { id: 5, title: 'hollow knight', developer: 'team cherry', status: 'installed', lastPlayed: '5 days ago', playtime: '45h' },
        { id: 6, title: 'disco elysium', developer: 'za/um', status: 'ready', lastPlayed: '2 weeks ago', playtime: '32h' }
    ],
    
    recent: [
        { id: 1, title: 'cyberpunk 2077', developer: 'cdpr', playtime: '2h today', image: '' },
        { id: 2, title: 'rimworld', developer: 'ludeon', playtime: '3h today', image: '' },
        { id: 3, title: 'factorio', developer: 'wube', playtime: '1h today', image: '' }
    ],
    
    updates: [
        { id: 3, title: 'factorio', developer: 'wube', version: '2.0.3', size: '342 MB' },
        { id: 5, title: 'hollow knight', developer: 'team cherry', version: '1.5.2', size: '156 MB' }
    ]
};

document.addEventListener('DOMContentLoaded', function() {
    // populate discover grid
    const discoverGrid = document.getElementById('discover-grid');
    if (discoverGrid) {
        renderDiscoverGames(discoverGrid, GAMES_DB.discover);
    }
    
    // populate library grid
    const libraryGrid = document.getElementById('library-grid');
    if (libraryGrid) {
        renderLibraryGames(libraryGrid, GAMES_DB.library);
    }
    
    // populate recent games
    const recentGrid = document.getElementById('recent-games');
    if (recentGrid) {
        renderRecentGames(recentGrid, GAMES_DB.recent);
    }
    
    // populate update games
    const updateGrid = document.getElementById('update-games');
    if (updateGrid) {
        renderUpdateGames(updateGrid, GAMES_DB.updates);
    }
    
    // filter handlers
    const filterChips = document.querySelectorAll('.filter-chip');
    filterChips.forEach(chip => {
        chip.addEventListener('click', function() {
            filterChips.forEach(c => c.classList.remove('active'));
            this.classList.add('active');
            
            const filter = this.textContent.toLowerCase();
            filterLibrary(filter);
        });
    });
    
    // search functionality
    const searchInputs = document.querySelectorAll('.search-input');
    searchInputs.forEach(input => {
        input.addEventListener('input', debounce(function(e) {
            const term = e.target.value.toLowerCase();
            handleSearch(term);
        }, 300));
    });
    
    // view toggle (grid/list)
    const viewBtns = document.querySelectorAll('.view-btn');
    viewBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            viewBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            toggleView(this.textContent.toLowerCase());
        });
    });
});

// render functions
function renderDiscoverGames(container, games) {
    container.innerHTML = games.map(game => `
        <div class="game-card" data-id="${game.id}" data-tags="${game.tags.join(' ')}">
            <div class="game-card-image"></div>
            <div class="game-card-content">
                <div class="game-card-title">${game.title}</div>
                <div class="game-card-developer">${game.developer}</div>
                <div class="game-card-meta">
                    <span class="game-rating">★ ${game.rating}</span>
                    <div class="game-tags">
                        ${game.tags.slice(0, 2).map(tag => `<span class="badge">${tag}</span>`).join('')}
                    </div>
                </div>
                <button class="btn btn-small btn-block">add to library</button>
            </div>
        </div>
    `).join('');
}

function renderLibraryGames(container, games) {
    container.innerHTML = games.map(game => `
        <div class="game-card" data-id="${game.id}">
            <div class="game-card-image"></div>
            <div class="game-card-content">
                <div class="game-card-title">${game.title}</div>
                <div class="game-card-developer">${game.developer}</div>
                <div class="game-card-stats">
                    <span class="badge ${game.status}">${game.status}</span>
                    <span class="playtime">${game.playtime}</span>
                </div>
                <div class="game-card-actions">
                    <button class="btn btn-small btn-primary">play</button>
                    <button class="btn btn-small">⋯</button>
                </div>
            </div>
        </div>
    `).join('');
}

function renderRecentGames(container, games) {
    container.innerHTML = games.map(game => `
        <div class="game-card small">
            <div class="game-card-image small"></div>
            <div class="game-card-content">
                <div class="game-card-title">${game.title}</div>
                <div class="game-card-meta">${game.playtime}</div>
            </div>
        </div>
    `).join('');
}

function renderUpdateGames(container, games) {
    container.innerHTML = games.map(game => `
        <div class="game-card small">
            <div class="game-card-image small"></div>
            <div class="game-card-content">
                <div class="game-card-title">${game.title}</div>
                <div class="game-card-meta">${game.version} · ${game.size}</div>
                <button class="btn btn-small">update</button>
            </div>
        </div>
    `).join('');
}

// filter functions
function filterLibrary(filter) {
    const games = document.querySelectorAll('#library-grid .game-card');
    
    games.forEach(game => {
        if (filter === 'all games') {
            game.style.display = 'block';
            return;
        }
        
        const status = game.querySelector('.badge')?.textContent.toLowerCase();
        if (status && status.includes(filter)) {
            game.style.display = 'block';
        } else {
            game.style.display = 'none';
        }
    });
}

function handleSearch(term) {
    if (!term) {
        document.querySelectorAll('.game-card').forEach(game => {
            game.style.display = 'block';
        });
        return;
    }
    
    document.querySelectorAll('.game-card').forEach(game => {
        const title = game.querySelector('.game-card-title')?.textContent.toLowerCase() || '';
        const developer = game.querySelector('.game-card-developer')?.textContent.toLowerCase() || '';
        
        if (title.includes(term) || developer.includes(term)) {
            game.style.display = 'block';
        } else {
            game.style.display = 'none';
        }
    });
}

function toggleView(view) {
    const container = document.querySelector('.library-grid');
    if (!container) return;
    
    if (view === 'list') {
        container.classList.add('list-view');
    } else {
        container.classList.remove('list-view');
    }
}

// utility: debounce
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// load more button
const loadMoreBtn = document.querySelector('.btn-load-more');
if (loadMoreBtn) {
    loadMoreBtn.addEventListener('click', function() {
        this.textContent = 'loading...';
        this.disabled = true;
        
        setTimeout(() => {
            this.textContent = 'load more games';
            this.disabled = false;
            showNotification('more games loaded (demo)', 'success');
        }, 1000);
    });
}

// export for use
window.gamesDB = GAMES_DB;