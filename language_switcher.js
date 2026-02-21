/* ------------------
   Language switcher / i18n (moved to separate file)
   ------------------ */

const translations = {
    sk: {
        'nav.products':'Produkty',
        'nav.about':'O nás',
        'nav.contact':'Kontakt',
        'header.cart':'Košík',
        'footer.news':'Nezaspíte žiadne novinky',
        'footer.emailPlaceholder':'Zadajte svoj e-mail',
        'footer.legal':'Obchodné podmienky',
        'footer.contact':'Kontakt',
        'footer.delivery':'Doprava',
        'footer.claims':'Reklamácie',
        'product1.title':'Ručník Delicate Cotton',
        'product1.price':'1 590 €',
        'product1.sizeLabel':'Veľkosť:',
        'product1.materialLabel':'Materiál:',
        'product1.weightLabel':'Gramáž:',
        'product1.addToCart':'PRIDAŤ DO KOŠÍKA',
        'features.premium':'Prémiová kvalita',
        'features.absorb':'Vysoká savosť',
        'features.durable':'Dlhá životnosť',
        'features.premium.desc':'Vysoká hustota vlákien pre maximálnu mäkkosť.',
        'features.absorb.desc':'Rýchlo absorbuje vlhkosť a rýchlo schne.',
        'features.durable.desc':'Odolný materiál vhodný na časté pranie.'
        ,
        'product.name.1':'Gym uterák 1',
        'product.name.2':'Gym uterák 2',
        'product.name.3':'Gym uterák 3',
        'product.name.4':'Gym uterák 4',
        'about.heading':'O nás',
        'about.text':'Lorem ipsum dolor sit amet consectetur adipisicing elit. Aperiam magni neque hic tenetur atque, tempore reprehenderit sint, corrupti libero maxime sequi doloremque labore, aut at dignissimos dolores sed non eos?'
        ,
        'footer.heading.legal':'PRÁVNE INFORMÁCIE',
        'footer.heading.service':'ZÁKAZNÍCKY SERVIS',
        'product1.description':'Prémiový ručník z jemného bavlneného froté s vysokou hustotou vlákien. Vyniká výnimočnou mäkkosťou, vysokou savosťou a dlhou životnosťou aj pri častom praní. Ideálny pre moderné kúpeľne alebo domáce spa.'
    },
    en: {
        'nav.products':'Products',
        'nav.about':'About',
        'nav.contact':'Contact',
        'header.cart':'Cart',
        'footer.news':'Don\'t miss updates',
        'footer.emailPlaceholder':'Enter your email',
        'footer.legal':'Terms & Conditions',
        'footer.contact':'Contact',
        'footer.delivery':'Delivery',
        'footer.claims':'Claims',
        'product1.title':'Delicate Cotton Towel',
        'product1.price':'1,590 €',
        'product1.sizeLabel':'Size:',
        'product1.materialLabel':'Material:',
        'product1.weightLabel':'Weight:',
        'product1.addToCart':'ADD TO CART',
        'features.premium':'Premium quality',
        'features.absorb':'High absorbency',
        'features.durable':'Long lasting',
        'features.premium.desc':'High yarn density for maximum softness.',
        'features.absorb.desc':'Quickly absorbs moisture and dries fast.',
        'features.durable.desc':'Durable material suitable for frequent washing.'
        ,
        'product.name.1':'Gym rug 1',
        'product.name.2':'Gym rug 2',
        'product.name.3':'Gym rug 3',
        'product.name.4':'Gym rug 4',
        'about.heading':'About',
        'about.text':'Lorem ipsum dolor sit amet consectetur adipisicing elit. Aperiam magni neque hic tenetur atque, tempore reprehenderit sint, corrupti libero maxime sequi doloremque labore, aut at dignissimos dolores sed non eos?'
        ,
        'footer.heading.legal':'LEGAL INFORMATION',
        'footer.heading.service':'CUSTOMER SERVICE',
        'product1.description':'A premium towel made from soft cotton terry with a high yarn density. It delivers exceptional softness, high absorbency and long-lasting durability even after frequent washing. Ideal for modern bathrooms or home spa use.'
    }
};

function applyTranslations(lang){
    document.querySelectorAll('[data-i18n]').forEach(el=>{
        const key = el.getAttribute('data-i18n');
        const text = translations[lang] && translations[lang][key];
        if(text !== undefined){
            el.textContent = text;
        }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(el=>{
        const key = el.getAttribute('data-i18n-placeholder');
        const text = translations[lang] && translations[lang][key];
        if(text !== undefined){
            el.placeholder = text;
        }
    });

    if(translations[lang] && translations[lang]['document.title']){
        document.title = translations[lang]['document.title'];
    }
}

function updateLangButtons(lang){
    document.querySelectorAll('.lang-btn').forEach(btn=>{
        btn.classList.toggle('active', btn.dataset.lang === lang);
    });
}

function setLanguage(lang){
    if(!translations[lang]) lang = 'sk';
    localStorage.setItem('siteLang', lang);
    applyTranslations(lang);
    updateLangButtons(lang);
}

// init language on load
window.addEventListener('DOMContentLoaded', ()=>{
    const saved = localStorage.getItem('siteLang');
    if(saved){
        setLanguage(saved);
    } else {
        const navLang = (navigator.language || navigator.userLanguage || 'sk').slice(0,2).toLowerCase();
        const lang = navLang === 'en' ? 'en' : 'sk';
        setLanguage(lang);
    }

    document.querySelectorAll('.lang-btn').forEach(btn=>{
        btn.addEventListener('click', ()=>{
            const lang = btn.dataset.lang;
            setLanguage(lang);

            // close desktop lang menu if open
            const langMenu = document.querySelector('.lang-menu');
            const langToggle = document.querySelector('.lang-toggle');
            if(langMenu && !langMenu.hasAttribute('hidden')){
                langMenu.setAttribute('hidden','');
                if(langToggle) langToggle.setAttribute('aria-expanded','false');
            }

            // close mobile hamburger menu if it's open
            const mobileMenu = document.getElementById('mobileMenu');
            const navToggle = document.querySelector('.nav-toggle');
            if(mobileMenu && mobileMenu.classList.contains('open')){
                mobileMenu.classList.remove('open');
                document.body.classList.remove('no-scroll');
                if(navToggle) navToggle.setAttribute('aria-expanded','false');
                mobileMenu.setAttribute('aria-hidden','true');
            }
        });
    });

    // Desktop dropdown toggle (icon) behaviour
    const langToggle = document.querySelector('.lang-toggle');
    const langMenu = document.querySelector('.lang-menu');
    if(langToggle && langMenu){
        langToggle.addEventListener('click', (e)=>{
            const opened = langMenu.hasAttribute('hidden');
            if(opened){
                langMenu.removeAttribute('hidden');
                langToggle.setAttribute('aria-expanded','true');
            } else {
                langMenu.setAttribute('hidden','');
                langToggle.setAttribute('aria-expanded','false');
            }
            e.stopPropagation();
        });

        // close menu when clicking outside
        document.addEventListener('click', ()=>{
            if(!langMenu.hasAttribute('hidden')){
                langMenu.setAttribute('hidden','');
                if(langToggle) langToggle.setAttribute('aria-expanded','false');
            }
        });

        // stop propagation when clicking inside menu
        langMenu.addEventListener('click', (e)=> e.stopPropagation());
    }
});
