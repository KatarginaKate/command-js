// // 1 - отримай body елемент і виведи його в консоль;
// const body = document.querySelector("body");
// console.log(body);
// // 2 - отримай елемент id="title" і виведи його в консоль;
// const title = document.querySelector("#title");
// console.log(title);
// // 3 - отримай елемент class="list" і виведи його в консоль;
// const list = document.querySelector(".list");
// console.log(list);
// // 4 - отримай всі елементи з атрибутом data-topic і виведи їх в консоль;
// const dataTopicElements = document.querySelectorAll("[data-topic]");
// console.log(dataTopicElements);
// // 5 - отримай перший елемент з списку всіх елементів з атрибутом data-topic і виведи його в консоль;
// const firstDataTopic = dataTopicElements[0];
// console.log(firstDataTopic);
// // 6 - отримай останній елемент з списку всіх елементів з атрибутом data-topic і виведи його в консоль;
// const lastDataTopic = dataTopicElements[dataTopicElements.length - 1];
// console.log(lastDataTopic);
// // 7 - який елемент є сусідом для h1? Знайти і виведи його в консоль;
// const h1 = document.querySelector("h1");
// const h1Sibling = h1.nextElementSibling;
// console.log(h1Sibling);
// // 8 - по тегу h3 знайти всі заголовки та виведи їх у консоль;
// const h3Elements = document.querySelectorAll("h3");
// console.log(h3Elements);
// // 9 - для кожного елмента h3 додай class="active", який змінить колір заголовка на червоний колір
// h3Elements.forEach((h3) => {
//   h3.classList.add("active");
// });
// // 10 - знайти елемент li який має атрибут data-topic з значенням "navigation" і виведи його в консоль;
// const navigationLi = document.querySelector('li[data-topic="navigation"]');
// console.log(navigationLi);
// // 11 - додай для знайденого елемента data-topic="navigation" атрибут style і зроби його backgroundColor жовтим
// navigationLi.setAttribute("style", "background-color: yellow;");
// // 12 - у елемента data-topic="navigation" знайди елемент р і зміни його текст на "Я змінив тут текст!".
// const navigationP = navigationLi.querySelector("p");
// navigationP.textContent = "Я змінив тут текст!";
// // 13 - створи const currentTopic = "manipulation"; після цього знайди елемент у якогоо атрибут data-topic має значення, яке зберігається у змінній currentTopic і виведи його в консоль;
// const currentTopic = "manipulation";
// const currentTopicElement = document.querySelector(`li[data-topic="${currentTopic}"]`);
// console.log(currentTopicElement);
// // 14 - додай до знайденого елемента атрибут style і зроби його backgroundColor блакитним;
// currentTopicElement.setAttribute("style", "background-color: lightblue;");
// // 15 - знайти в документі заголовок, який має class="completed" і виведи його в консоль;
// const completedTitle = document.querySelector(".completed");
// // 16 - видали елемент li в якому знаходиться заголовок, який має class="completed"
// const completedLi = completedTitle.closest("li");
// completedLi.remove();
// // 17 - після заголовка h1 (перед списком) додай новий елемент p і задай йому наступний текст: "Об'єктна модель документа (Document Object Model)"
// const newP = document.createElement("p");
// newP.textContent = "Об'єктна модель документа (Document Object Model)";
// h1.insertAdjacentElement("afterend", newP);
// // 18 - додай новий елемент списку у кінець списка, його заголовок це - "Властивість innerHTML" а опис (р) - "Ще один спосіб створити DOM-елементи і помістити їх в дерево - це використовувати рядки з тегами і дозволити браузеру зробити всю важку роботу". тобто, потрібно створити елемент LI потім наповнити H3 та P і готову LI закинути у кінець списку
// const newLi = document.createElement("li");
// const newH3 = document.createElement("h3");
// newH3.textContent = "Властивість innerHTML";
// // 19 - зроби це саме, але використовуй шаблонні рядки та метод insertAdjacentHTML()
// const newLiHTML = `<li>
//   <h3>Властивість innerHTML</h3>
//   <p>Ще один спосіб створити DOM-елементи і помістити їх в дерево - це використовувати рядки з тегами і дозволити браузеру зробити всю важку роботу</p>
// </li>`;
// list.insertAdjacentHTML("beforeend", newLiHTML);    
// // 20 - очисти список
// list.innerHTML = "";

// Створіть контейнер div (з класом number-container) в HTML-документі 
// та динамічно створіть 100 блоків (з класом number) наповнивши їх рандомними
// числами від 1 до 100 і додайте їх до контейнера div(numberContainer). 
// Парні числа повинні мати зелений фон (додати клас even), 
// Непарні числа - жовтий фон (додати клас odd).

// const randomNumber = () => Math.floor(Math.random() * 100) + 1;
const numberContainer = document.querySelector('.number-container');

const randomNumber = () => Math.floor(Math.random() * 100) + 1;

const numbers = Array.from({ length: 100 }, () => {
  const div = document.createElement('div');
  div.classList.add('number');

  const num = randomNumber();
  div.textContent = num;

  div.classList.add(num % 2 === 0 ? 'even' : 'odd');

  return div;
});

numberContainer.append(...numbers);

console.log(numbers);

// Form Events, Input, Focus, Blur and Submit.

// Використовуй шаблон форми з файлу html.

// 1 - При події `input`, якщо користувач ввів в поле більше 
// 6 символів то додати клас `success`. Якщо ж символів менше аніж 6,
// то клас `error`

const input = document.querySelector('.js-username-input');
input.addEventListener('input', (event) => {
  const inputValue = event.target.value.trim(); 
    if (inputValue.length > 6) {
        input.classList.add('success');
        input.classList.remove('error');
    } else {
        input.classList.add('error');
        input.classList.remove('success');
    }   
});

// 2 - При події `focus` зроби перевірку на пустоту поля інпута,
// якщо ж поле пусте, то зроби `outline` => `'3px solid red'`,
// якщо при фокусі поле непусте, то `outline` => `'3px solid green'`

input.addEventListener('focus', (event) => {
  const inputValue = input.value.trim();    
    if (inputValue === '') {    
        input.style.outline = '3px solid red';
    } else {
        input.style.outline = '3px solid green';
    }
});

// 3 - При події `blur` зроби перевірку на пустоту поля інпута,
// якщо ж поле пусте, то зроби `outline` => `'3px solid red'`, 
// якщо при фокусі поле непусте, то `outline` => `'3px solid lime'`
input.addEventListener('blur', (event) => {
  const inputValue = input.value.trim();  
    if (inputValue === '') {    
        input.style.outline = '3px solid red';
    } else {
        input.style.outline = '3px solid lime';
    }   
});

// 4 - При події `submit`. Відміни поведінку браузера по змовчуванню.
// Дістань данні з інпуту і чек боксу, зроби перевірку, 
// що інпут не порожній, також, що нажатий чек бокс у положення true,
// якщо користувач все виконав вірно, збери данні (userName)
// у обьект і виведи у консоль. У разі, якщо користувач не виконав
// одну із умов, виведи повідомлення. Також при події інпут реалізуй додавання 
// ім`я користувача у span, замість слова "Anonymous".
// Якщо користувач ввів ім`я, а потім видалив, зроби так,
// щоб на місце повернулось дефолтне знаяення "Anonymous".
// При відправці форми, очисти інпут, верни чек бокс у положення 
// false, верни дефолтне значення "Anonymous" у span.
const form = document.querySelector('.js-contact-form');
const userNameSpan = document.querySelector('.js-username-output');
const checkbox = document.querySelector('.js-policy-label input[type="checkbox"]    ');  
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const userName = input.value.trim();
  const isChecked = checkbox.checked;
    if (userName !== '' && isChecked) { 
        const userData = { userName };
        console.log(userData);
        input.value = '';
        checkbox.checked = false;
        userNameSpan.textContent = 'Anonymous';
    } else {
        console.log('Будь ласка, введіть ім\'я користувача та погодьтеся з умовами');
    }       
});
input.addEventListener('input', (event) => {
  const inputValue = event.target.value.trim(); 
    if (inputValue !== '') {
        userNameSpan.textContent = inputValue;
    } else {
        userNameSpan.textContent = 'Anonymous';
    }       
});

