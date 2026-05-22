history.scrollRestoration = 'manual';

function fixPadding() {
    const headerHeight = document.querySelector('header').offsetHeight;
    document.body.style.paddingTop = headerHeight + 'px';
}

fixPadding();
window.addEventListener('resize', fixPadding);

const currentPage = decodeURIComponent(window.location.pathname.split('/').pop());
document.querySelectorAll('nav a').forEach(link => {
    if (link.getAttribute('href') === currentPage) {
        link.style.textDecoration = 'underline';
    }
});