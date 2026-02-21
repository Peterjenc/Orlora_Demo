// SLIDESHOW
const slides = document.querySelectorAll('.slide');
let current = 0;

setInterval(()=>{
    if(!slides || slides.length === 0) return;
    slides[current].classList.remove('active');
    current = (current + 1) % slides.length;
    slides[current].classList.add('active');
},4000);



// INTRO
window.addEventListener("load", ()=>{
    const intro = document.querySelector(".intro");
    if(!intro) return;
    const params = new URLSearchParams(window.location.search);
    if(params.get('nointro') === '1'){
        // Hide intro immediately when navigated with nointro=1
        intro.style.display = 'none';
        // Remove the param from the URL to avoid affecting reloads
        const url = new URL(window.location);
        url.searchParams.delete('nointro');
        history.replaceState(null, '', url.pathname + url.search + url.hash);
        return;
    }

    setTimeout(()=> intro.classList.add("animate"), 100);
    setTimeout(()=> intro.style.display="none", 1300);
});



// PRODUCT IMAGE SWITCH (shared helper used in main product grid)
function nextImage(btn){
    const product = btn.closest('.product');
    const images = product.querySelectorAll('img');
    let index = [...images].findIndex(img=>img.classList.contains('active-img'));
    images[index].classList.remove('active-img');
    images[(index+1)%images.length].classList.add('active-img');
}

function prevImage(btn){
    const product = btn.closest('.product');
    const images = product.querySelectorAll('img');
    let index = [...images].findIndex(img=>img.classList.contains('active-img'));
    images[index].classList.remove('active-img');
    images[(index-1+images.length)%images.length].classList.add('active-img');
}



// REVEAL
window.addEventListener("scroll", ()=>{
    document.querySelectorAll('.reveal-section').forEach(section=>{
        const top = section.getBoundingClientRect().top;
        if(top < window.innerHeight * 0.85){
            section.classList.add('active');
        }
    });
});

// FOOTER: use IntersectionObserver for a separate, smaller reveal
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

/* MOBILE NAV TOGGLE */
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
