window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };

class UserManager {
    constructor() {
        this.users = JSON.parse(localStorage.getItem('mcUsers') || '[]');
        this.settings = JSON.parse(localStorage.getItem('mcSettings') || `{
            "apiUrl": "https://awesome.byethost11.com/auth.php"
        }`);

        // Ждем загрузки DOM
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.init());
        } else {
            setTimeout(() => this.init(), 100);
        }
    }

    init() {
        console.log('Initializing UserManager...');
        this.bindEvents();
        this.loadUsers();
        this.loadStats();
    }

    bindEvents() {
        console.log('Binding events...');

        // Проверяем существование элементов перед добавлением событий
        const elements = {
            addUser: document.getElementById('addUser'),
            searchUsers: document.getElementById('searchUsers'),
            filterStatus: document.getElementById('filterStatus'),
            settingsBtn: document.getElementById('settingsBtn'),
            saveSettings: document.getElementById('saveSettings'),
            importBtn: document.getElementById('importBtn'),
            exportBtn: document.getElementById('exportBtn')
        };

        // Добавляем события только если элементы существуют
        if (elements.addUser) {
            elements.addUser.addEventListener('click', () => this.showAddUserModal());
        }

        if (elements.searchUsers) {
            elements.searchUsers.addEventListener('input', (e) => this.searchUsers(e.target.value));
        }

        if (elements.filterStatus) {
            elements.filterStatus.addEventListener('change', (e) => this.filterUsers(e.target.value));
        }

        if (elements.settingsBtn) {
            elements.settingsBtn.addEventListener('click', () => this.showSettings());
        }

        if (elements.saveSettings) {
            elements.saveSettings.addEventListener('click', () => this.saveSettings());
        }

        if (elements.importBtn) {
            elements.importBtn.addEventListener('click', () => this.importUsers());
        }

        if (elements.exportBtn) {
            elements.exportBtn.addEventListener('click', () => this.exportUsers());
        }

        console.log('Events bound successfully');
    }

    async loadUsers() {
        try {
            const response = await this.apiCall('get_users');
            if (response.success) {
                this.users = response.users;
                this.saveUsers();
                this.renderUsers();
            } else {
                this.showNotification('Failed to load users: ' + response.message, 'error');
                this.renderUsers();
            }
        } catch (error) {
            this.showNotification('Connection error: ' + error.message, 'error');
            this.renderUsers();
        }
    }

    async loadStats() {
        try {
            const response = await this.apiCall('get_stats');
            if (response.success) {
                document.getElementById('statsActive').textContent = response.active;
                document.getElementById('statsBanned').textContent = response.banned;
                document.getElementById('statsTotal').textContent = response.total;
                document.getElementById('statsOnline').textContent = response.online;
            }
        } catch (error) {
            const activeUsers = this.users.filter(u => u.status === 'active').length;
            const bannedUsers = this.users.filter(u => u.status === 'banned').length;
            const totalUsers = this.users.length;
            const onlineUsers = this.users.filter(u => u.last_login && new Date(u.last_login) > Date.now() - 15 * 60 * 1000).length;

            document.getElementById('statsActive').textContent = activeUsers;
            document.getElementById('statsBanned').textContent = bannedUsers;
            document.getElementById('statsTotal').textContent = totalUsers;
            document.getElementById('statsOnline').textContent = onlineUsers;
        }
    }

    showAddUserModal() {
        const modal = document.createElement('div');
        modal.className = 'modal-overlay';
        modal.innerHTML = `
            <div class="modal-content">
                <h3>${i18n.translate('modal.add_user')}</h3>
                <div class="form-group">
                    <label>${i18n.translate('label.username')}</label>
                    <input type="text" id="newUsername" placeholder="${i18n.translate('placeholder.username')}" class="form-input">
                </div>
                <div class="form-group">
                    <label>${i18n.translate('label.password')}</label>
                    <input type="password" id="newPassword" placeholder="${i18n.translate('placeholder.password')}" class="form-input">
                </div>
                <div class="form-group">
                    <label>${i18n.translate('label.license_type')}</label>
                    <select id="newLicenseType" class="form-select">
                        <option value="lifetime">${i18n.translate('license.lifetime')}</option>
                        <option value="monthly">${i18n.translate('license.monthly')}</option>
                        <option value="trial">${i18n.translate('license.trial')}</option>
                    </select>
                </div>
                <div class="form-group">
                    <label>${i18n.translate('label.expires')}</label>
                    <input type="date" id="newExpires" class="form-input">
                </div>
                <div class="modal-actions">
                    <button class="btn-secondary" onclick="app.closeModal(this)">${i18n.translate('button.cancel')}</button>
                    <button class="btn-primary" onclick="app.addNewUser()">${i18n.translate('button.add_user')}</button>
                </div>
            </div>
        `;
        document.body.appendChild(modal);

        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 30);
        document.getElementById('newExpires').value = tomorrow.toISOString().split('T')[0];
    }

    closeModal(element) {
        element.closest('.modal-overlay').remove();
    }

    async addNewUser() {
        const username = document.getElementById('newUsername').value.trim();
        const password = document.getElementById('newPassword').value;
        const licenseType = document.getElementById('newLicenseType').value;
        const expires = document.getElementById('newExpires').value;

        if (!username || !password) {
            this.showNotification(i18n.translate('alert.fill_all_fields'), 'error');
            return;
        }

        try {
            const response = await this.apiCall('add_user', {
                username,
                password,
                licenseType,
                expires
            });

            if (response.success) {
                this.showNotification(i18n.translate('notification.user_added'));
                this.closeModal(document.querySelector('.btn-primary'));
                this.loadUsers();
                this.loadStats();
            } else {
                this.showNotification(response.message, 'error');
            }
        } catch (error) {
            this.showNotification(i18n.translate('alert.connection_error'), 'error');
        }
    }

    renderUsers() {
        const container = document.getElementById('usersList');
        if (!container) {
            console.error('usersList container not found');
            return;
        }

        if (this.users.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <svg viewBox="0 0 24 24">
                        <path d="M12,4A4,4 0 0,1 16,8A4,4 0 0,1 12,12A4,4 0 0,1 8,8A4,4 0 0,1 12,4M12,14C16.42,14 20,15.79 20,18V20H4V18C4,15.79 7.58,14 12,14Z" />
                    </svg>
                    <p>${i18n.translate('empty.no_users')}</p>
                    <button class="btn-primary" onclick="app.showAddUserModal()">${i18n.translate('button.add_first_user')}</button>
                </div>
            `;
            return;
        }

        container.innerHTML = '';

        this.users.forEach(user => {
            const isOnline = user.last_login && new Date(user.last_login) > Date.now() - 15 * 60 * 1000;
            const statusClass = isOnline ? 'online' : user.status;

            const userElement = document.createElement('div');
            userElement.className = `user-item ${statusClass}`;
            userElement.innerHTML = `
                <div class="user-info">
                    <div class="user-main">
                        <div class="user-username" onclick="app.editUser('${user.id}')">${user.username}</div>
                        <div class="user-status">
                            <span class="status-badge ${user.status}">${i18n.translate(`status.${user.status}`)}</span>
                            <span class="license-badge ${user.license_type}">${i18n.translate(`license.${user.license_type}`)}</span>
                            ${isOnline ? '<span class="status-badge online">Online</span>' : ''}
                        </div>
                    </div>
                    <div class="user-details">
                        <div class="user-detail">
                            <span>${i18n.translate('label.expires')}:</span>
                            <strong>${this.formatDate(user.expires_at)}</strong>
                        </div>
                        <div class="user-detail">
                            <span>HWID:</span>
                            <code>${user.hwid || i18n.translate('label.not_set')}</code>
                        </div>
                        <div class="user-detail">
                            <span>${i18n.translate('label.last_login')}:</span>
                            <span>${user.last_login ? this.formatDateTime(user.last_login) : i18n.translate('label.never')}</span>
                        </div>
                        ${user.notes ? `
                        <div class="user-detail">
                            <span>Notes:</span>
                            <span>${user.notes}</span>
                        </div>
                        ` : ''}
                    </div>
                </div>
                <div class="user-actions">
                    <button class="action-btn ${user.status === 'active' ? 'btn-warning' : 'btn-success'}" 
                            onclick="app.toggleUserStatus('${user.id}')" 
                            title="${user.status === 'active' ? i18n.translate('button.ban') : i18n.translate('button.activate')}">
                        <svg viewBox="0 0 24 24">
                            ${user.status === 'active' ?
                '<path d="M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4M12,6A6,6 0 0,0 6,12A6,6 0 0,0 12,18A6,6 0 0,0 18,12A6,6 0 0,0 12,6Z" />' :
                '<path d="M10,17L6,13L7.41,11.59L10,14.17L16.59,7.58L18,9M12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22A10,10 0 0,1 2,12A10,10 0 0,1 12,2Z" />'
            }
                        </svg>
                    </button>
                    <button class="action-btn btn-info" onclick="app.editUser('${user.id}')" title="${i18n.translate('button.edit')}">
                        <svg viewBox="0 0 24 24">
                            <path d="M20.71,7.04C21.1,6.65 21.1,6 20.71,5.63L18.37,3.29C18,2.9 17.35,2.9 16.96,3.29L15.12,5.12L18.87,8.87M3,17.25V21H6.75L17.81,9.93L14.06,6.18L3,17.25Z" />
                        </svg>
                    </button>
                    <button class="action-btn btn-danger" onclick="app.deleteUser('${user.id}')" title="${i18n.translate('button.delete')}">
                        <svg viewBox="0 0 24 24">
                            <path d="M19,4H15.5L14.5,3H9.5L8.5,4H5V6H19M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19Z" />
                        </svg>
                    </button>
                    <button class="action-btn btn-secondary" onclick="app.copyUserToken('${user.id}')" title="${i18n.translate('button.copy_token')}">
                        <svg viewBox="0 0 24 24">
                            <path d="M17,7H22V17H17V19A1,1 0 0,0 18,20H20V22H17.5C16.95,22 16,21.55 16,21C16,21.55 15.05,22 14.5,22H12V20H14A1,1 0 0,0 15,19V5A1,1 0 0,0 14,4H12V2H14.5C15.05,2 16,2.45 16,3C16,2.45 16.95,2 17.5,2H20V4H18A1,1 0 0,0 17,5V7M2,7H13V9H4V15H13V17H2V7Z" />
                        </svg>
                    </button>
                </div>
            `;
            container.appendChild(userElement);
        });
    }

    editUser(userId) {
        const user = this.users.find(u => u.id == userId);
        if (!user) return;

        const modal = document.createElement('div');
        modal.className = 'modal-overlay';
        modal.innerHTML = `
            <div class="modal-content">
                <h3>${i18n.translate('modal.edit_user')}</h3>
                <div class="form-group">
                    <label>${i18n.translate('label.username')}</label>
                    <input type="text" id="editUsername" value="${user.username}" class="form-input">
                </div>
                <div class="form-group">
                    <label>${i18n.translate('label.license_type')}</label>
                    <select id="editLicenseType" class="form-select">
                        <option value="lifetime" ${user.license_type === 'lifetime' ? 'selected' : ''}>${i18n.translate('license.lifetime')}</option>
                        <option value="monthly" ${user.license_type === 'monthly' ? 'selected' : ''}>${i18n.translate('license.monthly')}</option>
                        <option value="trial" ${user.license_type === 'trial' ? 'selected' : ''}>${i18n.translate('license.trial')}</option>
                    </select>
                </div>
                <div class="form-group">
                    <label>${i18n.translate('label.expires')}</label>
                    <input type="date" id="editExpires" value="${user.expires_at}" class="form-input">
                </div>
                <div class="form-group">
                    <label>${i18n.translate('label.notes')}</label>
                    <textarea id="editNotes" class="form-textarea" placeholder="${i18n.translate('placeholder.notes')}">${user.notes || ''}</textarea>
                </div>
                <div class="modal-actions">
                    <button class="btn-secondary" onclick="app.closeModal(this)">${i18n.translate('button.cancel')}</button>
                    <button class="btn-primary" onclick="app.saveUserEdit('${userId}')">${i18n.translate('button.save')}</button>
                </div>
            </div>
        `;
        document.body.appendChild(modal);
    }

    async saveUserEdit(userId) {
        const user = this.users.find(u => u.id == userId);
        if (!user) return;

        const username = document.getElementById('editUsername').value.trim();
        const licenseType = document.getElementById('editLicenseType').value;
        const expires = document.getElementById('editExpires').value;
        const notes = document.getElementById('editNotes').value;

        try {
            const response = await this.apiCall('update_user', {
                id: userId,
                username,
                licenseType,
                expires,
                notes
            });

            if (response.success) {
                this.showNotification(i18n.translate('notification.user_updated'));
                this.closeModal(document.querySelector('.btn-primary'));
                this.loadUsers();
            } else {
                this.showNotification(response.message, 'error');
            }
        } catch (error) {
            this.showNotification(i18n.translate('alert.connection_error'), 'error');
        }
    }

    async toggleUserStatus(userId) {
        const user = this.users.find(u => u.id == userId);
        if (!user) return;

        const newStatus = user.status === 'active' ? 'banned' : 'active';

        try {
            const response = await this.apiCall('update_user', {
                id: userId,
                status: newStatus
            });

            if (response.success) {
                this.showNotification(newStatus === 'active' ?
                    i18n.translate('notification.user_activated') :
                    i18n.translate('notification.user_banned'));
                this.loadUsers();
                this.loadStats();
            } else {
                this.showNotification(response.message, 'error');
            }
        } catch (error) {
            this.showNotification(i18n.translate('alert.connection_error'), 'error');
        }
    }

    async deleteUser(userId) {
        if (!confirm(i18n.translate('alert.confirm_delete'))) return;

        try {
            const response = await this.apiCall('delete_user', { userId });
            if (response.success) {
                this.showNotification(i18n.translate('notification.user_deleted'));
                this.loadUsers();
                this.loadStats();
            } else {
                this.showNotification(response.message, 'error');
            }
        } catch (error) {
            this.showNotification(i18n.translate('alert.connection_error'), 'error');
        }
    }

    async copyUserToken(userId) {
        const user = this.users.find(u => u.id == userId);
        if (!user) return;

        const token = btoa(JSON.stringify({
            username: user.username,
            license: user.license_type,
            expires: user.expires_at
        }));

        try {
            await navigator.clipboard.writeText(token);
            this.showNotification(i18n.translate('notification.token_copied'));
        } catch (error) {
            this.showNotification('Failed to copy token', 'error');
        }
    }

    searchUsers(query) {
        const filteredUsers = this.users.filter(user =>
            user.username.toLowerCase().includes(query.toLowerCase()) ||
            (user.hwid && user.hwid.toLowerCase().includes(query.toLowerCase()))
        );
        this.renderFilteredUsers(filteredUsers);
    }

    filterUsers(status) {
        if (status === 'all') {
            this.renderUsers();
        } else {
            const filteredUsers = this.users.filter(user => user.status === status);
            this.renderFilteredUsers(filteredUsers);
        }
    }

    renderFilteredUsers(users) {
        const container = document.getElementById('usersList');
        if (users.length === 0) {
            container.innerHTML = `<div class="empty-state">${i18n.translate('empty.no_results')}</div>`;
            return;
        }

        this.users = users;
        this.renderUsers();
    }

    showSettings() {
        const modal = document.createElement('div');
        modal.className = 'modal-overlay';
        modal.innerHTML = `
            <div class="modal-content">
                <h3>${i18n.translate('modal.settings')}</h3>
                <div class="form-group">
                    <label>${i18n.translate('label.api_url')}</label>
                    <input type="text" id="apiUrl" value="${this.settings.apiUrl}" class="form-input" placeholder="https://username.byethost11.com/auth.php">
                </div>
                <div class="modal-actions">
                    <button class="btn-secondary" onclick="app.closeModal(this)">${i18n.translate('button.cancel')}</button>
                    <button class="btn-primary" onclick="app.saveSettings()">${i18n.translate('button.save')}</button>
                </div>
            </div>
        `;
        document.body.appendChild(modal);
    }

    saveSettings() {
        this.settings.apiUrl = document.getElementById('apiUrl').value;
        localStorage.setItem('mcSettings', JSON.stringify(this.settings));
        this.showNotification(i18n.translate('notification.settings_saved'));
        this.closeModal(document.querySelector('.btn-primary'));
    }

    async apiCall(action, data = {}) {
        const response = await fetch(this.settings.apiUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ action, ...data })
        });
        return await response.json();
    }

    showNotification(message, type = 'success') {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'error' ? '#dc3545' : '#28a745'};
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 8px;
            z-index: 1001;
            animation: slideIn 0.3s ease;
        `;
        notification.textContent = message;

        document.body.appendChild(notification);
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }

    formatDate(dateString) {
        if (!dateString) return 'Never';
        return new Date(dateString).toLocaleDateString();
    }

    formatDateTime(dateString) {
        if (!dateString) return 'Never';
        return new Date(dateString).toLocaleString();
    }

    saveUsers() {
        localStorage.setItem('mcUsers', JSON.stringify(this.users));
    }

    exportUsers() {
        const dataStr = JSON.stringify(this.users, null, 2);
        const dataBlob = new Blob([dataStr], {type: 'application/json'});
        const url = URL.createObjectURL(dataBlob);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'mc_users_backup.json';
        link.click();
        URL.revokeObjectURL(url);
    }

    importUsers() {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = '.json';
        input.onchange = (e) => {
            const file = e.target.files[0];
            const reader = new FileReader();
            reader.onload = (e) => {
                try {
                    const importedUsers = JSON.parse(e.target.result);
                    this.users = importedUsers;
                    this.saveUsers();
                    this.renderUsers();
                    this.loadStats();
                    this.showNotification(i18n.translate('notification.users_imported'));
                } catch (error) {
                    this.showNotification(i18n.translate('alert.invalid_file'), 'error');
                }
            };
            reader.readAsText(file);
        };
        input.click();
    }
}

// Глобальная переменная
let app;

// Инициализация когда DOM готов
document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM loaded, initializing app...');
    window.app = new UserManager();
    app = window.app;
});
