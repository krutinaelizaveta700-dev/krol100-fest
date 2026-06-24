// ===== МОДАЛЬНОЕ ОКНО ДЛЯ БИЛЕТОВ (Главная страница) =====
const ticketModal = document.getElementById('ticketModal');
const closeBtn = document.querySelector('.close');
let ticketQuantity = 1;

// Управление количеством билетов
document.getElementById('decreaseQty')?.addEventListener('click', function() {
    if (ticketQuantity > 1) {
        ticketQuantity--;
        updateQuantityDisplay();
    }
});

document.getElementById('increaseQty')?.addEventListener('click', function() {
    if (ticketQuantity < 10) {
        ticketQuantity++;
        updateQuantityDisplay();
    }
});

function updateQuantityDisplay() {
    document.getElementById('ticketQuantityDisplay').textContent = ticketQuantity;
    document.getElementById('ticketQuantity').value = ticketQuantity;
}

// Открытие модального окна при клике на "Купить билеты"
document.querySelector('.buy-tickets-btn')?.addEventListener('click', function() {
    ticketModal.style.display = 'block';
    document.getElementById('ticketCategory').value = 'standard';
    ticketQuantity = 1;
    updateQuantityDisplay();
    document.getElementById('buyerName').value = '';
    document.getElementById('buyerPhone').value = '';
});

// Открытие модального окна при клике на кнопки "Купить" в карточках билетов
document.querySelectorAll('.buy-ticket-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        const type = this.getAttribute('data-type');
        ticketModal.style.display = 'block';
        document.getElementById('ticketCategory').value = type;
        ticketQuantity = 1;
        updateQuantityDisplay();
        document.getElementById('buyerName').value = '';
        document.getElementById('buyerPhone').value = '';
    });
});

// Закрытие модального окна
closeBtn?.addEventListener('click', function() {
    ticketModal.style.display = 'none';
});

// Закрытие при клике вне модального окна
window.addEventListener('click', function(event) {
    if (event.target === ticketModal) {
        ticketModal.style.display = 'none';
    }
    if (event.target === registerModal) {
        registerModal.style.display = 'none';
    }
});

document.getElementById('buyerPhone')?.addEventListener('input', function(e) {
    this.value = this.value.replace(/\D/g, '');
});

// ===== ОБРАБОТКА ОПЛАТЫ =====
document.getElementById('paymentButton')?.addEventListener('click', function() {
    const button = this;
    const originalText = button.textContent;
    
    // Получаем данные из формы
    const name = document.getElementById('buyerName').value.trim();
    const phone = document.getElementById('buyerPhone').value.trim();
    const category = document.getElementById('ticketCategory');
    const quantity = parseInt(document.getElementById('ticketQuantity').value);
    
    // Валидация
    if (!name) {
        alert('Пожалуйста, введите ваше имя');
        return;
    }
    
    if (!phone) {
        alert('Пожалуйста, введите номер телефона');
        return;
    }
    
    if (phone.length < 10) {
        alert('Пожалуйста, введите корректный номер телефона');
        return;
    }
    
    // Получаем название и цену категории
    const categoryNames = {
        'standard': 'Стандартный',
        'family': 'Семейный',
        'vip': 'VIP'
    };
    
    const prices = {
        'standard': 500,
        'family': 650,
        'vip': 1000
    };
    
    const type = category.value;
    const total = prices[type] * quantity;
    
    // Блокируем кнопку
    button.disabled = true;
    button.textContent = 'Обработка...';
    
    // Имитация процесса оплаты
    setTimeout(() => {
        button.textContent = 'Готово!';
        
        // Показываем уведомление
        showNotification(
            'Оплата успешно выполнена!',
            `Покупатель: ${name}\nТелефон: ${phone}\nТип: ${categoryNames[type]}\nКоличество: ${quantity} шт.\nСумма: ${total} руб.\n\nЭто учебный проект. Оплата не подключена.`
        );
        
        setTimeout(() => {
            button.textContent = originalText;
            button.disabled = false;
            ticketModal.style.display = 'none';
        }, 2000);
    }, 2000);
});

// ===== МОДАЛЬНОЕ ОКНО ДЛЯ РЕГИСТРАЦИИ (Страница Мероприятий) =====
const registerModal = document.getElementById('registerModal');
const registerCloseBtn = registerModal?.querySelector('.close');

// Данные мероприятий
const eventData = {
    'glass': {
        title: 'Разбей бокал',
        date: {
            place: '5 августа, главная сцена,',
            time: '13:00'
        },
        info: 'Участие бесплатное для зарегистрированных команд!',
        gift: 'Морковный напиток в подарок',
        registration: true
    },
    'orchestra': {
        title: 'Битва оркестров',
        date: {
            place: '9 июля, главная сцена,',
            time: '16:00'
        },
        info: 'Участие бесплатное для зарегистрированных команд!',
        gift: 'Барабанные палочки с автографом в подарок',
        registration: true
    },
    'rhythm': {
        title: 'Лови ритм',
        date: {
            place: '7 июня, главная сцена,',
            time: '15:00'
        },
        info: 'Участие бесплатное для зарегистрированных команд!',
        gift: '',
        registration: false
    }
};

// Открытие модального окна для регистрации
document.querySelectorAll('.register-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        const eventCard = this.closest('.event-card');
        const eventKey = eventCard.getAttribute('data-event');
        const eventInfo = eventData[eventKey];
        const dateHTML = `${eventInfo.date.place} ${eventInfo.date.time}`;
        
        if (eventInfo) {
            document.getElementById('eventModalTitle').textContent = eventInfo.title;
            document.getElementById('eventModalDate').textContent = `${eventInfo.date.place} ${eventInfo.date.time}`;
            document.querySelector('.event-modal-info').textContent = eventInfo.info;
            document.querySelector('.event-modal-gift').textContent = eventInfo.gift;
            if (eventInfo.registration) {
                document.getElementById('registerButton').textContent = "ЗАРЕГИСТРИРОВАТЬСЯ";
                document.getElementById('registerButton').disabled = false;
            }
            else {
                document.getElementById('registerButton').textContent = "ЗАВЕРШЕНО";
                document.getElementById('registerButton').disabled = true;
            }
        }
        registerModal.style.display = 'block';
    });
});

// Закрытие модального окна регистрации
registerCloseBtn?.addEventListener('click', function() {
    registerModal.style.display = 'none';
});

// ===== ОБРАБОТКА РЕГИСТРАЦИИ =====
document.getElementById('registerButton')?.addEventListener('click', function() {
    const button = this;
    const originalText = button.textContent;
    const eventName = document.getElementById('eventModalTitle').textContent;
    
    // Блокируем кнопку
    button.disabled = true;
    button.textContent = 'Регистрация...';
    
    // Имитация процесса регистрации
    setTimeout(() => {
        button.textContent = 'Зарегистрирован!';
        
        showNotification(
            'Регистрация успешно завершена!',
            `Мероприятие: ${eventName}\n\nВы успешно зарегистрированы на мероприятие!\nЖдем вас на фестивале!`
        );
        
        setTimeout(() => {
            button.textContent = originalText;
            button.disabled = false;
            registerModal.style.display = 'none';
        }, 2000);
    }, 2000);
});

// ===== ВКЛАДКИ НА СТРАНИЦЕ ПРОСТРАНСТВО =====
document.querySelectorAll('.tab-btn').forEach(tab => {
    tab.addEventListener('click', function() {
        // Удаляем активный класс у всех кнопок
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        
        // Добавляем активный класс текущей кнопке
        this.classList.add('active');
        
        // Скрываем все вкладки
        document.querySelectorAll('.tab-content').forEach(content => {
            content.classList.remove('active');
        });
        
        // Показываем выбранную вкладку
        const tabId = this.getAttribute('data-tab');
        document.getElementById(tabId)?.classList.add('active');
    });
});

// ===== УНИВЕРСАЛЬНОЕ УВЕДОМЛЕНИЕ =====
function showNotification(title, message) {
    // Создаем контейнер для уведомления
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #1a1a1a;
        border: 1px solid #9F0706;
        border-radius: 8px;
        padding: 20px 24px;
        max-width: 400px;
        z-index: 2000;
        animation: slideInRight 0.3s ease;
        box-shadow: 0 8px 32px rgba(0,0,0,0.5);
    `;
    
    notification.innerHTML = `
        <h3 style="color: #fff; margin-bottom: 18px; font-size: 18px;">${title}</h3>
        <p style="color: #fff; margin: 6px 0; white-space: pre-line; font-size: 14px; line-height: 1.2;">${message}</p>
        <button onclick="this.parentElement.remove()" style="
            position: absolute;
            top: 8px;
            right: 12px;
            background: none;
            border: none;
            color: #9F0706;
            font-size: 20px;
            cursor: pointer;
            font-family: 'Inter', sans-serif;
        ">×</button>
    `;
    
    document.body.appendChild(notification);
    
    // Автоматическое удаление через 5 секунд
    setTimeout(() => {
        notification.remove();
    }, 5000);
}

// Добавляем стили для анимации уведомлений
const styleSheet = document.createElement("style");
styleSheet.textContent = `
    @keyframes slideInRight {
        from {
            opacity: 0;
            transform: translateX(100px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
`;
document.head.appendChild(styleSheet);

