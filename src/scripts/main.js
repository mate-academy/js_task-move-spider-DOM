'use strict';

document.addEventListener('click', (e) => {
  const wall = document.querySelector('.wall');

  if (!wall || !wall.contains(e.target)) {
    return;
  }

  const spider = document.querySelector('.spider');
  const wallInfo = wall.getBoundingClientRect();

  const spiderHalfHeight = spider.clientHeight / 2;
  const spiderHalfWidth = spider.clientWidth / 2;

  const rowTop = e.clientY - spiderHalfHeight - wallInfo.top - wall.clientTop;
  const maxTop = wall.clientHeight - spider.offsetHeight;
  const boundedTop = Math.max(0, Math.min(rowTop, maxTop));

  const rowLeft = e.clientX - spiderHalfWidth - wallInfo.left - wall.clientLeft;
  const maxLeft = wall.clientWidth - spider.offsetWidth;
  const boundedLeft = Math.max(0, Math.min(rowLeft, maxLeft));

  spider.style.top = `${boundedTop}px`;
  spider.style.left = `${boundedLeft}px`;
});
