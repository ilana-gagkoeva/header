const burger = document.querySelector(".burger")
// document - команда с помощью которой мы заходим в код HTML
// т. е. на страницу
// querySelector - дословный перевод query - запрос
// Selector - искатель
// запрос на выборку, на поиск, конкретного элемента на странице
// т.е. этот метод ищет на странице элемент
// который мы укажем в скобках
// я ищу div с классом burger, поэтому поставила .
burger.addEventListener('click', function () {
    // тут мы пишем нашу реакцию на клик, т.е что 
    // произойдет после клика
    const menu = document.querySelector('header nav')
    if (menu.style.opacity === "1") {
        menu.style.opacity = "0"
        menu.style.visibility = "hidden"
        
        burger.classList.remove('active')
    }
    else {
        menu.style.opacity = "1"  
        menu.style.visibility = "visible" 
        burger.classList.add('active')
    }
})
// на какой элемент надо кликнуть - burger
// ставлю точку
// вызываю метод addEventListener, к-ый следит за всеми событиями
// происходящими на сайте
// в скобках указывается нужное событие - клик на бургер меню
