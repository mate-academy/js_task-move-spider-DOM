'use strict';

const wall = document.querySelector('.wall');
const spider = wall.querySelector('.spider');

document.addEventListener('click', (e) => {
  const rect = wall.getBoundingClientRect();
  const clickX = e.clientX - rect.left - wall.clientLeft;
  const clickY = e.clientY - rect.top - wall.clientTop;

  const x = clickX - spider.offsetWidth / 2;
  const y = clickY - spider.offsetHeight / 2;

  const maxX = wall.clientWidth - spider.offsetWidth;
  const maxY = wall.clientHeight - spider.offsetHeight;

  spider.style.left = `${Math.max(0, Math.min(x, maxX))}px`;
  spider.style.top = `${Math.max(0, Math.min(y, maxY))}px`;
});
