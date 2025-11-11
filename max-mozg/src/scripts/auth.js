document.addEventListener('DOMContentLoaded', function() {
  // Инициализация Telegram WebApp
  if (window.Telegram?.WebApp) {
    Telegram.WebApp.ready();
    Telegram.WebApp.expand();
    Telegram.WebApp.disableVerticalSwipes();
    
    // Настройка кнопки "Назад"
    Telegram.WebApp.BackButton.show();
    Telegram.WebApp.BackButton.onClick(() => {
      Telegram.WebApp.close();
    });
  }

  // Обработчики кликов по ролям
  const roleCards = document.querySelectorAll('.role-card');
  roleCards.forEach(card => {
    card.addEventListener('click', function() {
      const role = this.getAttribute('data-role');
      
      // Эффект нажатия
      this.style.transform = 'scale(0.95)';
      setTimeout(() => {
        this.style.transform = '';
      }, 150);
      
      // Сохранение роли и переход
      setTimeout(() => {
        navigateToDashboard(role);
      }, 200);
    });
  });

  function navigateToDashboard(role) {
    if (window.Telegram?.WebApp) {
      // Сохранение в CloudStorage (будущая интеграция)
      Telegram.WebApp.CloudStorage.setItem('max_user_role', role, () => {
        // Редирект с параметром
        window.location.href = `dashboard.html?role=${encodeURIComponent(role)}`;
      });
    } else {
      // Для локальной разработки
      localStorage.setItem('max_user_role', role);
      window.location.href = `dashboard.html?role=${encodeURIComponent(role)}`;
    }
  }
});