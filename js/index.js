document.addEventListener("DOMContentLoaded", function () {
  // Находим все элементы с классом copyPromo
  const copyButtons = document.querySelectorAll("#promocode");
  const notification = document.querySelector(".notification");

  // Для каждой кнопки копирования
  copyButtons.forEach((button) => {
    // Добавляем обработчик клика
    button.addEventListener("click", function () {
      // Находим ближайший элемент promo относительно текущей кнопки
      const promoElement =
        this.closest("#promocode").querySelector("#promoText");

      // Проверяем, что элемент найден
      if (promoElement) {
        // Создаем временный textarea для копирования
        const tempTextarea = document.createElement("textarea");
        tempTextarea.value = promoElement.textContent || promoElement.innerText;
        document.body.appendChild(tempTextarea);

        // Выделяем и копируем текст
        tempTextarea.select();
        document.execCommand("copy");

        // Удаляем временный элемент
        document.body.removeChild(tempTextarea);

        // Показываем уведомление
        showNotification("Промокод скопирован!");
      }
    });
  });

  // Функция для показа уведомления
  function showNotification(message) {
    if (!notification) return;

    // Устанавливаем текст уведомления
    notification.textContent = message;

    // Показываем уведомление
    notification.style.display = "block";

    // Через 3 секунды скрываем уведомление
    setTimeout(() => {
      notification.style.display = "none";
    }, 3000);
  }
});
