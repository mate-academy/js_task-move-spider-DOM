'use strict';

document.addEventListener('click', (e) => {
  const wall = document.querySelector('.wall');
  const spider = document.querySelector('.spider');

  if (!wall.contains(e.target)) {
    return;
  }

  const wallRect = wall.getBoundingClientRect();

  let spiderLeft =
    e.clientX - wallRect.left - wall.clientLeft - spider.offsetWidth / 2;
  let spiderTop =
    e.clientY - wallRect.top - wall.clientTop - spider.offsetHeight / 2;

  const maxLeft = wall.clientWidth - spider.offsetWidth;
  const maxTop = wall.clientHeight - spider.offsetHeight;

  if (spiderLeft < 0) {
    spiderLeft = 0;
  } else if (spiderLeft > maxLeft) {
    spiderLeft = maxLeft;
  }

  if (spiderTop < 0) {
    spiderTop = 0;
  } else if (spiderTop > maxTop) {
    spiderTop = maxTop;
  }

  spider.style.left = `${spiderLeft}px`;
  spider.style.top = `${spiderTop}px`;
});
