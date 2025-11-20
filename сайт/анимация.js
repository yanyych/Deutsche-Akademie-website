document.addEventListener("DOMContentLoaded", function() {
    // Обработчик для кнопки "Посмотреть больше" на десктопе
    const showMoreButtonTablet = document.querySelector('.show-more'); // переменная showMoreButtonTablet, в которую сохраняю результат вызова метода querySelector, который находит первый элемент с классом show-more
    const hiddenTeachersTablet = document.getElementById('more'); // создается переменная hiddenTeachersTablet, в которой сохраняется элемент с ID more

    if (showMoreButtonTablet && hiddenTeachersTablet) { // Проверяется наличие обоих элементов
        showMoreButtonTablet.addEventListener('click', function(event) { // Добавляем слушатель события click к кнопке "Показать больше". Когда пользователь нажимает эту кнопку, вызывается функция-обработчик
            event.preventDefault(); // Предотвращаем переход по ссылке (предотвращает стандартное поведение браузера при нажатии на кнопку)
            hiddenTeachersTablet.style.display = 'flex'; // Показываем скрытый блок
            showMoreButtonTablet.style.display = 'none'; // Скрываем кнопку "Посмотреть больше"
        });
    }

    // Обработчик для кнопки "Посмотреть больше" на мобильных устройствах
    const showMoreButtonPhone = document.querySelector('.show__more__phone'); // Находим кнопку "Показать больше" для мобильной версии и сохраняем её в переменную showMoreButtonPhone
    const hiddenCardsContainer = document.getElementById('more__phone'); // Находим скрытый блок с контентом для мобильных устройств и сохраняем его в переменную hiddenCardsContainer

    showMoreButtonPhone.addEventListener('click', function(event) {
        event.preventDefault(); // Предотвращаем переход по ссылке
        hiddenCardsContainer.style.display = 'flex'; // Показываем скрытый блок
        showMoreButtonPhone.style.display = 'none'; // Скрываем кнопку "Посмотреть больше"
    });

    //Отзывы

    //строка инициализирует слайдер на элементе с классом .slider-wrapper и сохраняет его в переменной swiper

    const swiper = new Swiper('.slider-wrapper', { // создание нового экземпляра объекта Swiper с использованием конструктора new (swiper – это переменная, которая будет хранить ссылку на созданный экземпляр объекта Swiper, '.slider-wrapper' – селектор CSS, который указывает на элемент страницы, к которому будет применен слайдер)
        loop: true, // включение режима циклической проклики
        grabCursor: true, // включение захвата курсора при движении мышью
        spaceBetween: 50, // настройка интервала между слайдерами 

        pagination: {
            el: '.swiper-pagination', // указание элемента, который будет использоваться для отображения paginator (набор точек)
            clickable: true, // разрешение кликаемых индикаторов (пользователи могут кликать на эти точки/индикаторы)
            dynamicBullets: true // вместо того чтобы показывать все точки сразу, будут видны только несколько ближайших к текущему слайду
        },

        navigation: {
            nextEl: '.swiper-button-next', // кнопка для перехода к следующему слайдеру
            prevEl: '.swiper-button-prev',
        },

        breakpoints: {
            0: {
                slidesPerView: 1 // 1 слайдер на экране при ширине экрана меньше 620 пикселов
            },
            620: {
                slidesPerView: 2 // 2 слайдера на экране при ширине экрана от 620 до 1024 пикселов
            },
            1024: {
                slidesPerView: 3
            }
        }

    });

// Получаем все ссылки в меню
const menuLinks = document.querySelectorAll('.menu-link'); //  строка использует метод document.querySelectorAll, чтобы получить все элементы с классом menu-link. Результат сохраняется в переменную menuLinks

// Функция для закрытия меню
function closeMenu() {
    const menuToggle = document.getElementById('menu__toggle'); // Внутри функции находим элемент с ID menu__toggle и сохраняем его в переменную menuToggle
    menuToggle.checked = false; // Снимаем галочку с чекбокса (Устанавливаем свойство checked элемента menuToggle в false, что фактически закрывает меню)
}

// Добавляем обработчик события на каждую ссылку
menuLinks.forEach(link => { // Используем метод forEach для перебора каждого элемента в коллекции menuLinks. Каждый элемент передается в функцию как параметр link
    link.addEventListener('click', closeMenu); // Для каждой ссылки добавляется слушатель события click, который вызывает функцию closeMenu при нажатии на ссылку
});

document.querySelector('input[type="tel"]').addEventListener('keydown', function(event) { // находит первый элемент <input>, у которого атрибут type равен "tel"
    // Разрешаем только цифры (0-9)
    const key = event.key; //  Свойство key объекта event, которое содержит строку, представляющую нажатую клавишу

    // Список разрешенных клавиш (Создается массив allowedKeys, содержащий список названий клавиш, которые должны быть разрешены даже если они не являются цифрами)
    const allowedKeys = [
        'Backspace',
        'Delete',
        'ArrowLeft',
        'ArrowRight'
    ];

    // Проверка, является ли нажатая клавиша цифрой или одной из разрешенных
    if (!/\d/.test(key) && !allowedKeys.includes(key)) { // выражение /\d/ соответствует любой цифре от 0 до 9 (содержится ли название нажатой клавиши в массиве allowedKeys)
        event.preventDefault(); // предотвращает ввод любого символа, который не прошел предыдущие проверки
    } 
});

    
});