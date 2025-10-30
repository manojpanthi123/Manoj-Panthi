// Highlight the active navbar link
const navLinks = document.querySelectorAll('.nav-btn');
const currentPage = window.location.pathname.split("/").pop();

navLinks.forEach(link => {
  if(link.getAttribute('href') === currentPage) {
    link.classList.add('active');
  }
});
