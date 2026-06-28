document.addEventListener('DOMContentLoaded', () => {

    // --- ЭЛЕМЕНТЫ ДЛЯ ЗАГЛУШКИ ---
    const placeholder = document.getElementById('placeholderBlock');
    const notifyBtn = document.getElementById('notifyBtn');
    const refreshBtn = document.getElementById('refreshPlaceholderBtn');
    const emptyActionBtn = document.getElementById('emptyActionBtn');

    // --- УНИВЕРСАЛЬНАЯ СИСТЕМА МОДАЛЬНЫХ ОКОН ---

    // Открытие модалки
    document.querySelectorAll('[data-modal]').forEach(trigger => {
        trigger.addEventListener('click', function(e) {
            e.preventDefault();
            const modalId = this.dataset.modal;
            const modal = document.getElementById(`modal-${modalId}`);
            if (modal) {
                modal.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
        });
    });

    // Закрытие по кнопке с data-close
    document.querySelectorAll('[data-close]').forEach(btn => {
        btn.addEventListener('click', function() {
            const modalId = this.dataset.close;
            const modal = document.getElementById(modalId);
            if (modal) {
                modal.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    });

    // Закрытие по клику на фон (оверлей)
    document.querySelectorAll('.modal-overlay').forEach(overlay => {
        overlay.addEventListener('click', function(e) {
            if (e.target === this) {
                this.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    });

    // Закрытие по Escape
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            const activeModal = document.querySelector('.modal-overlay.active');
            if (activeModal) {
                activeModal.classList.remove('active');
                document.body.style.overflow = '';
            }
        }
    });

    // Кнопка "Принять" для политики конфиденциальности
    document.querySelectorAll('[data-accept]').forEach(btn => {
        btn.addEventListener('click', function() {
            const modalId = this.dataset.accept;
            const modal = document.getElementById(modalId);
            if (modal) {
                modal.classList.remove('active');
                document.body.style.overflow = '';
                showToast('✅ Спасибо! Вы приняли политику конфиденциальности.');
            }
        });
    });

    // --- TOAST УВЕДОМЛЕНИЯ ---
    function showToast(message) {
        const oldToast = document.querySelector('.toast-notification');
        if (oldToast) oldToast.remove();

        const toast = document.createElement('div');
        toast.className = 'toast-notification';
        toast.textContent = message;
        toast.style.cssText = `
            position: fixed;
            bottom: 30px;
            left: 50%;
            transform: translateX(-50%);
            background: #1a1a1a;
            color: #e0e0e0;
            padding: 14px 28px;
            border-radius: 12px;
            border: 1px solid #2a2a2a;
            font-size: 15px;
            z-index: 2000;
            box-shadow: 0 10px 40px rgba(0,0,0,0.7);
            animation: slideUp 0.3s ease;
            max-width: 90%;
            text-align: center;
        `;

        if (!document.getElementById('toastStyles')) {
            const style = document.createElement('style');
            style.id = 'toastStyles';
            style.textContent = `
                @keyframes slideUp {
                    from { opacity: 0; transform: translateX(-50%) translateY(20px); }
                    to { opacity: 1; transform: translateX(-50%) translateY(0); }
                }
            `;
            document.head.appendChild(style);
        }

        document.body.appendChild(toast);

        setTimeout(() => {
            if (toast.parentNode) {
                toast.style.opacity = '0';
                toast.style.transition = 'opacity 0.3s';
                setTimeout(() => toast.remove(), 350);
            }
        }, 3500);
    }

    // --- ОСТАЛЬНАЯ ЛОГИКА (фильтры, кнопки, поиск) ---

    const filterTags = document.querySelectorAll('.filter-tag');
    filterTags.forEach(tag => {
        tag.addEventListener('click', function() {
            filterTags.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            const filterName = this.textContent.trim();
            const headerText = document.querySelector('.discover-header p');
            if (headerText) {
                headerText.textContent = `Показаны моды по фильтру: ${filterName} (пока пусто)`;
                setTimeout(() => {
                    headerText.textContent = 'Тысячи модов для Minecraft — в темной теме';
                }, 2000);
            }
        });
    });

    if (notifyBtn) {
        notifyBtn.addEventListener('click', function() {
            const originalText = this.textContent;
            this.textContent = '✅ Готово!';
            this.style.backgroundColor = '#2e7d32';
            this.style.boxShadow = '0 0 20px rgba(46, 125, 50, 0.3)';
            setTimeout(() => {
                this.textContent = originalText;
                this.style.backgroundColor = '';
                this.style.boxShadow = '';
            }, 2500);
        });
    }

    if (refreshBtn) {
        refreshBtn.addEventListener('click', function() {
            placeholder.style.transition = 'opacity 0.2s, transform 0.2s';
            placeholder.style.opacity = '0.6';
            placeholder.style.transform = 'scale(0.98)';
            setTimeout(() => {
                placeholder.style.opacity = '1';
                placeholder.style.transform = 'scale(1)';
                const icon = placeholder.querySelector('.placeholder-icon');
                const title = placeholder.querySelector('h2');
                const desc = placeholder.querySelector('p');
                if (icon) icon.textContent = '🔄';
                if (title) title.textContent = 'Обновлено!';
                if (desc) desc.textContent = 'Мы проверили — модов всё ещё нет, но мы работаем над этим. Загляните позже!';
                setTimeout(() => {
                    if (icon) icon.textContent = '🧩';
                    if (title) title.textContent = 'Здесь пока нет модов';
                    if (desc) {
                        desc.textContent = 'Мы работаем над наполнением библиотеки. Совсем скоро здесь появятся самые интересные и полезные моды для Minecraft.';
                    }
                }, 3000);
            }, 300);
        });
    }

    if (emptyActionBtn) {
        emptyActionBtn.addEventListener('click', function() {
            const headerText = document.querySelector('.discover-header p');
            if (headerText) {
                const original = headerText.textContent;
                headerText.textContent = '⏳ Загрузка... (шутка, модов пока нет)';
                headerText.style.color = '#b388ff';
                setTimeout(() => {
                    headerText.textContent = original;
                    headerText.style.color = '';
                }, 2000);
            }
        });
    }

    const searchInput = document.querySelector('.search-bar input');
    const searchBtn = document.querySelector('.search-bar button');
    
    if (searchBtn) {
        searchBtn.addEventListener('click', function(e) {
            e.preventDefault();
            handleSearch();
        });
    }
    
    if (searchInput) {
        searchInput.addEventListener('keydown', function(e) {
            if (e.key === 'Enter') {
                e.preventDefault();
                handleSearch();
            }
        });
    }
    
    function handleSearch() {
        const query = searchInput.value.trim();
        if (query === '') {
            const headerText = document.querySelector('.discover-header p');
            if (headerText) {
                const original = headerText.textContent;
                headerText.textContent = '🔍 Введите запрос для поиска (модов всё равно нет 😄)';
                headerText.style.color = '#ffb74d';
                setTimeout(() => {
                    headerText.textContent = original;
                    headerText.style.color = '';
                }, 2500);
            }
        } else {
            showToast(`🔍 Поиск по запросу "${query}" пока не работает, но мы скоро это исправим!`);
        }
    }

    console.log('🧩 FourSteps Library — все модальные окна успешно загружены!');
});