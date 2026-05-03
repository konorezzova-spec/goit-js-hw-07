const images = [
  {
    url: "https://images.pexels.com/photos/140134/pexels-photo-140134.jpeg?dpr=2&h=750&w=1260",
    alt: "White and Black Long Fur Cat",
  },
  {
    url: "https://images.pexels.com/photos/213399/pexels-photo-213399.jpeg?dpr=2&h=750&w=1260",
    alt: "Orange and White Koi Fish Near Yellow Koi Fish",
  },
  {
    url: "https://images.pexels.com/photos/219943/pexels-photo-219943.jpeg?dpr=2&h=750&w=1260",
    alt: "Group of Horses Running",
  },
  {
    url: "https://cdn.pixabay.com/photo/2019/05/17/09/27/the-alps-4209272_1280.jpg",
    alt: "Alpine Spring Meadows",
  },
  {
    url: "https://cdn.pixabay.com/photo/2019/05/16/21/10/landscape-4208255_1280.jpg",
    alt: "Nature Landscape",
  },
  {
    url: "https://cdn.pixabay.com/photo/2019/05/17/04/35/lighthouse-4208843_1280.jpg",
    alt: "Lighthouse Coast Sea",
  }
];

// Напиши скрипт для створення галереї зображень на основі масиву даних. HTML містить список ul.gallery.
// <ul class="gallery"></ul>

// Використовуй масив об'єктів images для створення елементів <img>, вкладених в <li>.
// Ти можеш створити й додати HTML-елементи, використовуючи document.createElement() і elem.append() або шаблонні рядки і elem.insertAdjacentHTML().
// Усі елементи галереї повинні додаватися в DOM за одну операцію додавання.
// Додай мінімальне оформлення галереї флексбоксами через CSS класи.

'use strict';

const galleryList = document.querySelector('.gallery');

const galleryItems = images
  .map(image => {
  return `<li><img src="${image.url}" alt="${image.alt}"></li>`;
  })
  .join('');
galleryList.insertAdjacentHTML('beforeend', galleryItems);

galleryList.style.display = 'flex';
galleryList.style.flexWrap = 'wrap';
galleryList.style.rowGap = '48px';
galleryList.style.columnGap = '24px';
galleryList.style.padding = 0;

const galleryItem = document.querySelectorAll('.gallery li');

galleryItem.forEach(item => {
  item.style.listStyleType = 'none';
  item.style.margin = 0;
  item.style.paddingLeft = 0;
  item.style.width = 'calc((100% - 24px * 2) / 3)';
});

const galleryImgs = document.querySelectorAll('.gallery img');

galleryImgs.forEach(item => {
  item.style.width = '100%';
  item.style.display = 'block';
  item.style.width = '100%';
  item.style.height = '100%';
  item.style.objectFit = 'cover';
});

