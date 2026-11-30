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
  // 2
  let allSections = document.querySelectorAll('section.block');
  let menuLinks = document.querySelectorAll('.desktop-nav-wrap a, .mobile-drawer ul a');

  for (let i = 0; i < menuLinks.length; i++) {
    menuLinks[i].addEventListener('click', function (event) {
      event.preventDefault();
      let text = this.textContent.trim();

      if (text === 'Home' && heroBlock) {
        heroBlock.scrollIntoView({ behavior: 'smooth' });
      }
      if (text === 'Services' && allSections[0]) {
        allSections[0].scrollIntoView({ behavior: 'smooth' });
      }
      if (text === 'About' && allSections[1]) {
        allSections[1].scrollIntoView({ behavior: 'smooth' });
      }
      if (text === 'Works' && allSections[2]) {
        allSections[2].scrollIntoView({ behavior: 'smooth' });
      }
      if (text === 'Blog' && allSections[3]) {
        allSections[3].scrollIntoView({ behavior: 'smooth' });
      }
      if (text === 'Clients' && allSections[4]) {
        allSections[4].scrollIntoView({ behavior: 'smooth' });
      }
      if (text === 'Contact' && allSections[5]) {
        allSections[5].scrollIntoView({ behavior: 'smooth' });
      }
    });
  }
});
