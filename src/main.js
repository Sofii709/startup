document.addEventListener('DOMContentLoaded', function () {
  // 1
  let heroBlock = document.querySelector('.hero');
  let bannerBlock = document.querySelector('.like-work');
  let navbar = document.querySelector('.navbar-container');

  window.addEventListener('scroll', function () {
    let scrollPos = window.scrollY;
    if (heroBlock) {
      heroBlock.style.backgroundPositionY = (scrollPos * 0.5) + 'px';
    }
    if (bannerBlock) {
      let distance = scrollPos - bannerBlock.offsetTop;
      bannerBlock.style.backgroundPositionY = (distance * 0.4) + 'px';
    }
    if (navbar) {
      if (scrollPos > 100) {
        navbar.classList.add('fixed-navbar');
      } else {
        navbar.classList.remove('fixed-navbar');
      }
    }
  });
});
