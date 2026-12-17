document.addEventListener("DOMContentLoaded", function () {

    // Находим элементы слайдера
    const slider = document.querySelector(".slider");
    const slides = document.querySelector(".slides");
    const slideItems = document.querySelectorAll(".slide");

    const prevButton = document.querySelector(".slider-prev");
    const nextButton = document.querySelector(".slider-next");

    // Проверяем наличие элементов
    if (!slider || !slides || slideItems.length === 0 ||
        !prevButton || !nextButton) {
        return;
    }

    let currentSlide = 0;
    let timer;

    // Переключение слайдов
    function showSlide(index) {

        currentSlide = (index + slideItems.length) % slideItems.length;

        slides.style.transform =
            `translateX(-${currentSlide * 100}%)`;
    }

    // Следующий слайд
    function nextSlide() {
        showSlide(currentSlide + 1);
    }

    // Предыдущий слайд
    function prevSlide() {
        showSlide(currentSlide - 1);
    }

    // Автоматическое переключение
    function startTimer() {
        timer = setInterval(nextSlide, 5000);
    }

    // Перезапуск таймера
    function resetTimer() {
        clearInterval(timer);
        startTimer();
    }

    // Кнопка вперед
    nextButton.addEventListener("click", function () {
        nextSlide();
        resetTimer();
    });

    // Кнопка назад
    prevButton.addEventListener("click", function () {
        prevSlide();
        resetTimer();
    });

    // Остановка при наведении мыши
    slider.addEventListener("mouseenter", function () {
        clearInterval(timer);
    });

    // Продолжение после ухода мыши
    slider.addEventListener("mouseleave", function () {
        resetTimer();
    });

    // Запускаем слайдер
    showSlide(0);
    startTimer();

});

window.addEventListener("load", function () {
    const preloader = document.querySelector("#preloader");
    if (preloader) {
        preloader.classList.add("hidden");
    }
});