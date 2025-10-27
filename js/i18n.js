class I18n {
    constructor() {
        this.translations = {
            en: {
                // Header and navigation
                'title.dashboard': 'Minecraft User Manager',
                'nav.users': 'Users',
                'nav.settings': 'Settings',
                'nav.stats': 'Statistics',

                // Statistics
                'stats.active': 'Active Users',
                'stats.banned': 'Banned Users',
                'stats.total': 'Total Users',
                'stats.online': 'Online Now',

                // Search and filters
                'placeholder.search': 'Search users...',
                'filter.all': 'All Users',
                'filter.active': 'Active',
                'filter.banned': 'Banned',
                'filter.online': 'Online',

                // User management
                'button.add_user': 'Add User',
                'button.import': 'Import',
                'button.export': 'Export',
                'button.edit': 'Edit',
                'button.delete': 'Delete',
                'button.ban': 'Ban',
                'button.activate': 'Activate',
                'button.copy_token': 'Copy Token',
                'button.save': 'Save',
                'button.cancel': 'Cancel',
                'button.add_first_user': 'Add First User',

                // Modal titles
                'modal.add_user': 'Add New User',
                'modal.edit_user': 'Edit User',
                'modal.settings': 'Settings',

                // Form labels
                'label.username': 'Username',
                'label.password': 'Password',
                'label.license_type': 'License Type',
                'label.expires': 'Expires On',
                'label.notes': 'Notes',
                'label.api_url': 'API URL',
                'label.auto_sync': 'Auto Sync',
                'label.last_login': 'Last Login',
                'label.hwid': 'HWID',

                // Placeholders
                'placeholder.username': 'Enter username',
                'placeholder.password': 'Enter password',
                'placeholder.notes': 'Add notes about this user...',
                'placeholder.api_url': 'http://localhost/auth.php',

                // License types
                'license.lifetime': 'Lifetime',
                'license.monthly': 'Monthly',
                'license.trial': 'Trial',

                // Status types
                'status.active': 'Active',
                'status.banned': 'Banned',
                'status.online': 'Online',
                'status.offline': 'Offline',

                // Empty states
                'empty.no_users': 'No users found',
                'empty.no_results': 'No matching users found',
                'empty.add_first_user': 'Add your first user to get started',

                // Notifications
                'notification.user_added': 'User added successfully',
                'notification.user_updated': 'User updated successfully',
                'notification.user_deleted': 'User deleted successfully',
                'notification.user_banned': 'User banned successfully',
                'notification.user_activated': 'User activated successfully',
                'notification.token_copied': 'Token copied to clipboard',
                'notification.settings_saved': 'Settings saved successfully',
                'notification.users_imported': 'Users imported successfully',
                'notification.language_changed': 'Language changed to English',

                // Alerts and confirmations
                'alert.fill_all_fields': 'Please fill all required fields',
                'alert.user_exists': 'User already exists',
                'alert.server_error': 'Server error occurred',
                'alert.connection_error': 'Connection error',
                'alert.confirm_delete': 'Are you sure you want to delete this user?',
                'alert.invalid_file': 'Invalid file format',

                // Tooltips
                'tooltip.add_user': 'Add new Minecraft user',
                'tooltip.import': 'Import users from backup',
                'tooltip.export': 'Export users to backup',
                'tooltip.settings': 'System settings',
                'tooltip.edit_user': 'Edit user details',
                'tooltip.ban_user': 'Ban/Unban user',
                'tooltip.copy_token': 'Copy user access token',
                'tooltip.delete_user': 'Delete user permanently'
            },
            ru: {
                // Header and navigation
                'title.dashboard': 'Менеджер пользователей Minecraft',
                'nav.users': 'Пользователи',
                'nav.settings': 'Настройки',
                'nav.stats': 'Статистика',

                // Statistics
                'stats.active': 'Активные',
                'stats.banned': 'Забаненные',
                'stats.total': 'Всего',
                'stats.online': 'Онлайн сейчас',

                // Search and filters
                'placeholder.search': 'Поиск пользователей...',
                'filter.all': 'Все пользователи',
                'filter.active': 'Активные',
                'filter.banned': 'Забаненные',
                'filter.online': 'Онлайн',

                // User management
                'button.add_user': 'Добавить пользователя',
                'button.import': 'Импорт',
                'button.export': 'Экспорт',
                'button.edit': 'Редактировать',
                'button.delete': 'Удалить',
                'button.ban': 'Забанить',
                'button.activate': 'Активировать',
                'button.copy_token': 'Скопировать токен',
                'button.save': 'Сохранить',
                'button.cancel': 'Отмена',
                'button.add_first_user': 'Добавить первого пользователя',

                // Modal titles
                'modal.add_user': 'Добавить пользователя',
                'modal.edit_user': 'Редактировать пользователя',
                'modal.settings': 'Настройки',

                // Form labels
                'label.username': 'Имя пользователя',
                'label.password': 'Пароль',
                'label.license_type': 'Тип лицензии',
                'label.expires': 'Истекает',
                'label.notes': 'Заметки',
                'label.api_url': 'API URL',
                'label.auto_sync': 'Авто-синхронизация',
                'label.last_login': 'Последний вход',
                'label.hwid': 'HWID',

                // Placeholders
                'placeholder.username': 'Введите имя пользователя',
                'placeholder.password': 'Введите пароль',
                'placeholder.notes': 'Добавьте заметки об этом пользователе...',
                'placeholder.api_url': 'http://localhost/auth.php',

                // License types
                'license.lifetime': 'Навсегда',
                'license.monthly': 'Месячная',
                'license.trial': 'Пробная',

                // Status types
                'status.active': 'Активен',
                'status.banned': 'Забанен',
                'status.online': 'Онлайн',
                'status.offline': 'Оффлайн',

                // Empty states
                'empty.no_users': 'Пользователи не найдены',
                'empty.no_results': 'Подходящие пользователи не найдены',
                'empty.add_first_user': 'Добавьте первого пользователя для начала работы',

                // Notifications
                'notification.user_added': 'Пользователь успешно добавлен',
                'notification.user_updated': 'Пользователь успешно обновлен',
                'notification.user_deleted': 'Пользователь успешно удален',
                'notification.user_banned': 'Пользователь успешно забанен',
                'notification.user_activated': 'Пользователь успешно активирован',
                'notification.token_copied': 'Токен скопирован в буфер обмена',
                'notification.settings_saved': 'Настройки успешно сохранены',
                'notification.users_imported': 'Пользователи успешно импортированы',
                'notification.language_changed': 'Язык изменен на русский',

                // Alerts and confirmations
                'alert.fill_all_fields': 'Пожалуйста, заполните все обязательные поля',
                'alert.user_exists': 'Пользователь уже существует',
                'alert.server_error': 'Произошла ошибка сервера',
                'alert.connection_error': 'Ошибка соединения',
                'alert.confirm_delete': 'Вы уверены, что хотите удалить этого пользователя?',
                'alert.invalid_file': 'Неверный формат файла',

                // Tooltips
                'tooltip.add_user': 'Добавить нового пользователя Minecraft',
                'tooltip.import': 'Импортировать пользователей из резервной копии',
                'tooltip.export': 'Экспортировать пользователей в резервную копию',
                'tooltip.settings': 'Системные настройки',
                'tooltip.edit_user': 'Редактировать данные пользователя',
                'tooltip.ban_user': 'Забанить/Разбанить пользователя',
                'tooltip.copy_token': 'Скопировать токен доступа пользователя',
                'tooltip.delete_user': 'Удалить пользователя навсегда'
            }
        };

        this.currentLang = localStorage.getItem('language') || 'en';
        this.init();
    }

    init() {
        this.updateLanguageButtons();
        this.translatePage();
        this.bindEvents();
    }

    bindEvents() {
        const langButtons = document.querySelectorAll('.lang-btn');
        langButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const lang = btn.getAttribute('data-lang');
                this.setLanguage(lang);
            });
        });

        document.addEventListener('DOMContentLoaded', () => {
            this.updateLanguageButtons();
            this.translatePage();
        });
    }

    updateLanguageButtons() {
        const langButtons = document.querySelectorAll('.lang-btn');
        langButtons.forEach(btn => {
            const lang = btn.getAttribute('data-lang');
            if (lang === this.currentLang) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });
    }

    setLanguage(lang) {
        if (this.currentLang === lang) return;

        this.currentLang = lang;
        localStorage.setItem('language', lang);

        this.translatePage();
        this.updateLanguageButtons();

        const message = this.translate('notification.language_changed');
        if (window.app && window.app.showNotification) {
            window.app.showNotification(message);
        }
    }

    translatePage() {
        const elements = document.querySelectorAll('[data-i18n]');
        elements.forEach(el => {
            const key = el.getAttribute('data-i18n');

            if (el.tagName === 'INPUT' && el.getAttribute('placeholder')) {
                el.setAttribute('placeholder', this.translate(key));
            } else if (el.tagName === 'INPUT' && el.type === 'button') {
                el.value = this.translate(key);
            } else {
                el.textContent = this.translate(key);
            }

            // Добавляем tooltips если есть атрибут data-tooltip
            const tooltipKey = el.getAttribute('data-tooltip');
            if (tooltipKey) {
                el.title = this.translate(tooltipKey);
            }
        });
    }

    translate(key) {
        const translations = this.translations[this.currentLang];
        return translations[key] || this.translations['en'][key] || key;
    }
}

const i18n = new I18n();