'use strict';

const wall = document.querySelector('.wall');
const spider = document.querySelector('.spider');

document.addEventListener('click', (e) => {
  const wallObj = wall.getBoundingClientRect();
  const x = e.clientX;
  const y = e.clientY;

  const isInside =
    x >= wallObj.left &&
    x <= wallObj.right &&
    y <= wallObj.bottom &&
    y >= wallObj.top;

  if (!isInside) {
    return;
  }

  spider.style.left = `${x - wallObj.left - wall.clientLeft - spider.clientWidth}px`;
  spider.style.top = `${y - wallObj.top - wall.clientTop - spider.clientHeight}px`;
});
