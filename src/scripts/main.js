document.addEventListener('DOMContentLoaded', function () {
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
