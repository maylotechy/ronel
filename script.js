const hamburgerBtn = document.getElementById('hamburger-btn');
const navMenu = document.getElementById('nav-menu');
const navContainer = document.getElementById('nav-container');

hamburgerBtn.addEventListener('click', () => {
    navMenu.classList.toggle('show');
    navContainer.classList.toggle('active');
});