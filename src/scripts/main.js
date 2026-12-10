'use strict';

const wall = document.querySelector('.wall');
const spider = document.querySelector('.spider');

wall.addEventListener('click', (e) => {
  const wallRect = wall.getBoundingClientRect();

  const maxX = wall.clientWidth - spider.offsetWidth;
  const maxY = wall.clientHeight - spider.offsetHeight;

  let targetX = e.clientX - wallRect.left - wall.clientLeft - spider.offsetWidth / 2;
  let targetY = e.clientY - wallRect.top - wall.clientTop - spider.offsetHeight / 2;

  targetX = Math.max(0, Math.min(targetX, maxX));
  targetY = Math.max(0, Math.min(targetY, maxY));

  spider.style.left = `${targetX}px`;
  spider.style.top = `${targetY}px`;
});
