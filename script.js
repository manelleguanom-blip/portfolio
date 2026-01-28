let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

menuIcon.onclick = () => {
    menuIcon.classList.toggle('bx-x');
    navbar.classList.toggle('active');
}


let sections = document.querySelectorAll('section');
let navLinks = document.querySelectorAll('header nav a');
window.onscroll = () => {
    sections.forEach(sec => {
        let top = window.scrollY;
        let offset = sec.offsetTop - 150;
        let height = sec.offsetHeight;
        let id = sec.getAttribute('id');

        if(top >= offset && top < offset + height) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                document.querySelector('header nav a[href*=' + id + ']').classList.add('active');
           });
        };
    });

    let header = document.querySelector('header');

    header.classList.toggle('sticky',window.scrollY > 100);

    menuIcon.classList.remove('bx-x');
    navbar.classList.remove('active');
};

ScrollReveal({ 
    reset: true,
    distance: '80px',
    duration: 2000,
    delay: 200
});

ScrollReveal().reveal('.ACCEUIL-content, .heading', { origin: 'top'});
ScrollReveal().reveal('img, .service-container, .projets-box, .CONTACTS form ', { origin: 'bottom'});
ScrollReveal().reveal('.ACCEUIL-content h1,.À-PROPOS-DE-MOI-img', { origin: 'left'});
ScrollReveal().reveal('.ACCEUIL-content p,.À-PROPOS-DE-MOI-content', { origin: 'right'});

const typed = new Typed('.multiple-text', {
    strings: ['Developpeuse Fronted', 'Developpeuse de systèmes embarqués sur Arduino', 'Designer Web'],
    typeSpeed: 100,
    backSpeed: 50,
    backDelay: 100,
    loop: true
}
);
