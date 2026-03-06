// assets/js/dashboard.js
// dashboard-specific functionality

document.addEventListener('DOMContentLoaded', function() {
    // profile dropdown
    const profileBtn = document.getElementById('profile-menu');
    const profileDropdown = document.getElementById('profile-dropdown');
    
    if (profileBtn && profileDropdown) {
        profileBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            profileDropdown.classList.toggle('show');
        });
        
        // close dropdown when clicking outside
        document.addEventListener('click', function(e) {
            if (!profileBtn.contains(e.target) && !profileDropdown.contains(e.target)) {
                profileDropdown.classList.remove('show');
            }
        });
    }
    
    // refresh data button
    const refreshBtn = document.querySelector('.btn-icon-only:first-child');
    if (refreshBtn) {
        refreshBtn.addEventListener('click', function() {
            this.classList.add('loading');
            
            // simulate refresh
            setTimeout(() => {
                this.classList.remove('loading');
                showNotification('dashboard updated', 'success');
            }, 1000);
        });
    }
    
    // action chips
    document.querySelectorAll('.action-chip').forEach(chip => {
        chip.addEventListener('click', function() {
            const action = this.textContent.trim();
            showNotification(`${action} action triggered (demo)`, 'info');
        });
    });
    
    // quick action buttons
    document.querySelectorAll('.btn-primary.btn-block').forEach(btn => {
        btn.addEventListener('click', function() {
            showNotification('new release wizard (demo)', 'info');
        });
    });
});

// showNotification function (reuse from auth.js or define here)
function showNotification(message, type = 'info') {
    const existing = document.querySelector('.notification');
    if (existing) existing.remove();
    
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `<span class="notification-icon">${type === 'success' ? '✓' : 'ℹ'}</span>${message}`;
    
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
        display: flex;
        align-items: center;
        gap: 8px;
        min-width: 300px;
    `;
    
    if (type === 'success') {
        notification.style.borderLeftColor = 'var(--success)';
        notification.style.borderLeftWidth = '4px';
    }
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.2s ease forwards';
        setTimeout(() => notification.remove(), 200);
    }, 3000);
}