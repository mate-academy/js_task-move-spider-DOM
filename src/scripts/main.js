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

  let spiderLeft = x - wallObj.left - wall.clientLeft - spider.clientWidth / 2;
  let spiderTop = y - wallObj.top - wall.clientTop - spider.clientHeight / 2;

  spiderLeft = Math.max(0, spiderLeft);
  spiderLeft = Math.min(wall.clientWidth - spider.clientWidth, spiderLeft);
  spiderTop = Math.max(0, spiderTop);
  spiderTop = Math.min(wall.clientHeight - spider.clientHeight, spiderTop);

  spider.style.left = `${spiderLeft}px`;
  spider.style.top = `${spiderTop}px`;
});
