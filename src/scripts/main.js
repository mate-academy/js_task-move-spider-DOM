'use strict';

document.addEventListener('click', (e) => {
  if (!e.target.closest('.wall')) {
    return;
  }

  const wall = document.querySelector('.wall');
  const spider = document.querySelector('.spider');

  const coords = wall.getBoundingClientRect();

  const spiderCenterWidth = spider.offsetWidth / 2;
  const spiderCenterHeight = spider.offsetHeight / 2;

  const coordX = Math.min(
    Math.max(e.clientX - coords.left - wall.clientLeft - spiderCenterWidth, 0),
    wall.clientWidth - spider.offsetWidth,
  );
  const coordY = Math.min(
    Math.max(e.clientY - coords.top - wall.clientTop - spiderCenterHeight, 0),
    wall.clientHeight - spider.offsetHeight,
  );

  spider.style.left = coordX + 'px';
  spider.style.top = coordY + 'px';
});
