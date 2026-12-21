'use strict';

document.addEventListener('click', (e) => {
  // write code here
  const wall = e.target.closest('.wall');

  if (!wall) {
    return;
  }

  const spider = document.querySelector('.spider');

  const { left: relLeft, top: relTop } = wall.getBoundingClientRect();

  const x = Math.min(
    Math.max(e.clientX - relLeft - wall.clientLeft - spider.offsetWidth / 2, 0),
    wall.clientWidth - spider.offsetWidth,
  );

  const y = Math.min(
    Math.max(e.clientY - relTop - wall.clientTop - spider.offsetHeight / 2, 0),
    wall.clientHeight - spider.offsetHeight,
  );

  spider.style.left = `${x}px`;
  spider.style.top = `${y}px`;
});
