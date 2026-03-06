// assets/js/ui.js
// production UI interactions and state management

document.addEventListener('DOMContentLoaded', function() {
    // active navigation highlight
    highlightActiveNav();
    
    // settings page handlers
    initSettings();
    
    // profile dropdown (if any)
    initProfileMenu();
});

// highlight current navigation item
function highlightActiveNav() {
    const currentPath = window.location.pathname;
    const navItems = document.querySelectorAll('.nav-item');
    
    navItems.forEach(item => {
        const href = item.getAttribute('href');
        if (href && currentPath.endsWith(href)) {
            item.classList.add('active');
        }
    });
}

// settings page initialization
function initSettings() {
    const saveBtn = document.getElementById('save-settings');
    if (!saveBtn) return;
    
    // load settings from localStorage
    loadSettings();
    
    saveBtn.addEventListener('click', function() {
        saveSettings();
    });
    
    // make settings rows interactive
    document.querySelectorAll('.settings-row').forEach(row => {
        row.addEventListener('click', function(e) {
            if (e.target.tagName === 'BUTTON') return;
            
            const settingKey = this.querySelector('span:first-child')?.textContent;
            const settingValue = this.querySelector('span:last-child');
            
            if (settingValue && settingKey) {
                toggleSetting(settingKey, settingValue);
            }
        });
    });
}

// load settings from localStorage
function loadSettings() {
    const settings = JSON.parse(localStorage.getItem('gamescope_settings')) || {
        visibility: 'private',
        region: 'eu-west',
        scale: '100%',
        accel: 'enabled'
    };
    
    const visibilityBadge = document.getElementById('visibility-badge');
    const downloadRegion = document.getElementById('download-region');
    const uiScale = document.getElementById('ui-scale');
    const hwAccel = document.getElementById('hw-accel');
    
    if (visibilityBadge) visibilityBadge.textContent = settings.visibility;
    if (downloadRegion) downloadRegion.textContent = settings.region;
    if (uiScale) uiScale.textContent = settings.scale;
    if (hwAccel) hwAccel.textContent = settings.accel;
}

// save settings to localStorage
function saveSettings() {
    const settings = {
        visibility: document.getElementById('visibility-badge')?.textContent || 'private',
        region: document.getElementById('download-region')?.textContent || 'eu-west',
        scale: document.getElementById('ui-scale')?.textContent || '100%',
        accel: document.getElementById('hw-accel')?.textContent || 'enabled'
    };
    
    localStorage.setItem('gamescope_settings', JSON.stringify(settings));
    showNotification('Settings saved', 'success');
}

// toggle setting values
function toggleSetting(key, valueElement) {
    const currentValue = valueElement.textContent;
    
    switch(key.toLowerCase()) {
        case 'profile visibility':
            valueElement.textContent = currentValue === 'private' ? 'public' : 'private';
            break;
        case 'download region':
            const regions = ['eu-west', 'us-east', 'asia', 'auto'];
            const currentIndex = regions.indexOf(currentValue);
            valueElement.textContent = regions[(currentIndex + 1) % regions.length];
            break;
        case 'interface scale':
            const scales = ['100%', '125%', '150%'];
            const scaleIndex = scales.indexOf(currentValue);
            valueElement.textContent = scales[(scaleIndex + 1) % scales.length];
            break;
        case 'hardware accel':
            valueElement.textContent = currentValue === 'enabled' ? 'disabled' : 'enabled';
            break;
    }
}

// profile menu
function initProfileMenu() {
    const profile = document.querySelector('.sidebar-profile');
    if (!profile) return;
    
    profile.addEventListener('click', function() {
        // toggle profile menu (simplified)
        console.log('profile menu clicked');
    });
}

// notification system (reused from auth.js but included for completeness)
function showNotification(message, type = 'info') {
    const existing = document.querySelector('.notification');
    if (existing) existing.remove();
    
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: var(--bg-tertiary);
        border: 1px solid var(--border-strong);
        color: var(--text-primary);
        padding: 12px 24px;
        border-radius: var(--radius-md);
        z-index: 1000;
        animation: slideIn 0.2s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// add slide animation if not exists
if (!document.querySelector('#ui-animation-style')) {
    const style = document.createElement('style');
    style.id = 'ui-animation-style';
    style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
    `;
    document.head.appendChild(style);
}