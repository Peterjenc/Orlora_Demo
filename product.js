// REVEAL (product page)
window.addEventListener("scroll", ()=>{
    document.querySelectorAll('.reveal-section').forEach(section=>{
        const top = section.getBoundingClientRect().top;
        if(top < window.innerHeight * 0.85){
            section.classList.add('active');
        }
    });
});

// FOOTER: IntersectionObserver reveal for footer
(() => {
    const footer = document.querySelector('footer.footer-reveal');
    if(!footer) return;

    const obs = new IntersectionObserver((entries, observer)=>{
        entries.forEach(entry=>{
            if(entry.isIntersecting){
                footer.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, {threshold: 0.08});

    obs.observe(footer);
})();

/* MOBILE NAV TOGGLE (product page) */
(() => {
    const navToggle = document.querySelector('.nav-toggle');
    const mobileMenu = document.getElementById('mobileMenu');
    if(!navToggle || !mobileMenu) return;

    function closeMenu(){
        mobileMenu.classList.remove('open');
        document.body.classList.remove('no-scroll');
        navToggle.setAttribute('aria-expanded','false');
        mobileMenu.setAttribute('aria-hidden','true');
    }

    navToggle.addEventListener('click', ()=>{
        const opened = mobileMenu.classList.toggle('open');
        document.body.classList.toggle('no-scroll', opened);
        navToggle.setAttribute('aria-expanded', opened ? 'true' : 'false');
        mobileMenu.setAttribute('aria-hidden', opened ? 'false' : 'true');
    });

    // close when clicking overlay background
    mobileMenu.addEventListener('click', (e)=>{
        if(e.target === mobileMenu) closeMenu();
    });

    // close when clicking a link
    mobileMenu.querySelectorAll('a').forEach(a=> a.addEventListener('click', closeMenu));
})();
