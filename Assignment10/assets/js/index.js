// active links

const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section');
window.addEventListener('scroll',function(){
    let scrollPosition =window.scrollY+100;
    sections.forEach(function(section){
        let sectionTop = section.offsetTop;
        let sectionHeight = section.offsetHeight;
        if(scrollPosition>=sectionTop && scrollPosition<sectionTop+sectionHeight){
            navLinks.forEach(link=>{
                link.classList.remove('active');
            });
             let activeLink = document.querySelector(
                `.nav-link[href="#${section.id}"]`
            );
            if(activeLink){
                activeLink.classList.add('active')
            }
        }
    })
})

// dark mode
let html = document.documentElement
let darkModeBtn =document.getElementById('theme-toggle-button');
darkModeBtn.addEventListener('click',function(){
 html.classList.toggle('dark')
})


// nav and tabs

const filters = document.querySelectorAll('.portfolio-filter');
const items = document.querySelectorAll('.portfolio-item');

filters.forEach(btn => {
    btn.addEventListener('click', function () {

        let filter = this.dataset.filter;

        // 1. active buttons reset
     filters.forEach(btn => {
    btn.classList.remove(
        'bg-gradient-to-r',
        'from-primary',
        'to-secondary',
        'text-white'
    );
});

this.classList.add(
    'bg-gradient-to-r',
    'from-primary',
    'to-secondary',
    'text-white'
);

        // 2. reset all items first
        items.forEach(item => {
            item.classList.remove('hidden');
        });

        // 3. apply filter
        items.forEach(item => {
            let category = item.dataset.category;

            if (filter !== "all" && category !== filter) {
                item.classList.add('hidden');
            }
        });

    });
});


// slider

const track = document.getElementById('testimonials-carousel');
const slides = document.querySelectorAll('.testimonial-card');
const nextBtn = document.getElementById('next-testimonial');
const prevBtn = document.getElementById('prev-testimonial');
const indicators = document.querySelectorAll('.carousel-indicator');
let index = 0;

function cardCount() {
    if (window.innerWidth >= 1024) return 3; // lg
    if (window.innerWidth >= 640) return 2; 
    return 1;                                
}

function updateCarousel() {
    const visible = cardCount();
    const maxIndex = slides.length - visible;
    
    if (index > maxIndex) {
        index = Math.max(0, maxIndex);
    }

    const cardWidth = slides[0].getBoundingClientRect().width;

    // RTL Layout Adjustments:
    // Standard LTR uses negative translate, RTL needs positive translate.
    const isRTL = document.documentElement.dir === 'rtl' || window.getComputedStyle(track).direction === 'rtl';
    const translationValue = isRTL ? (index * cardWidth) : -(index * cardWidth);
    
    track.style.transform = `translateX(${translationValue}px)`;

    indicators.forEach((dot, i) => {
        const dotIndex = parseInt(dot.dataset.index);
        const isActive = dotIndex === index;
        
        dot.classList.toggle('bg-accent', isActive);
        dot.classList.toggle('bg-slate-400', !isActive);
        dot.setAttribute('aria-selected', isActive ? 'true' : 'false');
    });
}

nextBtn.addEventListener('click', () => {
    const visible = cardCount();
    const maxIndex = slides.length - visible;
    if (index < maxIndex) {
        index++;
        updateCarousel();
    }
});

prevBtn.addEventListener('click', () => {
    if (index > 0) {
        index--;
        updateCarousel();
    }
});

indicators.forEach(dot => {
    dot.addEventListener('click', () => {
        const visible = cardCount();
        const maxIndex = slides.length - visible;
        let targetIndex = parseInt(dot.dataset.index);
        
        index = Math.min(targetIndex, maxIndex);
        
        updateCarousel();

        indicators.forEach((d, i) => {
            const isActive = parseInt(d.dataset.index) === index;
            
            d.classList.toggle('bg-accent', isActive);
            d.classList.toggle('bg-slate-400', !isActive);
            d.setAttribute('aria-selected', isActive ? 'true' : 'false');
        });
    });
});

window.addEventListener('resize', updateCarousel);

updateCarousel();


// scroll to top

const scrollBtn = document.getElementById('scroll-to-top');
window.addEventListener('scroll',()=>{
    if(window.scrollY > 300){
        scrollBtn.classList.remove('opacity-0', 'invisible');
        scrollBtn.classList.add('opacity-100', 'visible');

    }
    else{
           scrollBtn.classList.add('opacity-0', 'invisible');
        scrollBtn.classList.remove('opacity-100', 'visible');
    }
})

scrollBtn.addEventListener('click',()=>{
    window.scrollTo({
        top:0,
        behavior:'smooth'
    });
});



//setting btn 

const settingBtn = document.getElementById('settings-toggle');
const sideBar = document.getElementById('settings-sidebar');
const closeBtn = document.getElementById('close-settings');

function openSideBar(){
    sideBar.classList.remove('translate-x-full');
    sideBar.setAttribute('aria-hidden','false');
    settingBtn.setAttribute('aria-expand','true')
}
function closeSideBar(){
    sideBar.classList.add('translate-x-full');
    sideBar.setAttribute('aria-hidden','true');
    settingBtn.setAttribute('aria-expand','false')
}

settingBtn.addEventListener('click',openSideBar);
closeBtn.addEventListener('click',closeSideBar);

document.addEventListener('click',(e)=>{
    const isClickInside = sideBar.contains(e.target);
    const isBtn = settingBtn.contains(e.target);
    if(!isClickInside&&!isBtn&&!sideBar.classList.contains('translate-x-full')){
        closeSideBar()
    }
})



//color change 

const colors = [
    '#FF5733', 
    '#33FF57', 
    '#3357FF', 
    '#F3FF33', 
    '#FF33F3', 
    '#33FFF0',
    '#9B59B6', 
    '#34495E' 
];

const grid = document.getElementById('theme-colors-grid');

colors.forEach(color => {
    const btn = document.createElement('button');
    btn.className =
        "color-option w-10 h-10 rounded-lg cursor-pointer transition-all hover:scale-110";

    btn.style.backgroundColor = color;
    btn.dataset.color = color;

    btn.addEventListener('click', () => {
        document.documentElement.style.setProperty('--color-primary', color);
        document.documentElement.style.setProperty('--color-secondary', color); 
        document.documentElement.style.setProperty('--theme-color', color); 

        document.querySelectorAll('.color-option').forEach(b => {
            b.classList.remove(
                'ring-4',
                'ring-offset-2'
            );
        });

      
        btn.classList.add(
            'ring-4',
            'ring-offset-2'
        );
    });

    grid.appendChild(btn);
});


const fontButtons = document.querySelectorAll('.font-option');

function updateFontActiveState(activeButton) {
    fontButtons.forEach(btn => {
        btn.classList.remove('active', 'border-primary', 'ring-2', 'ring-primary/20');
        btn.setAttribute('aria-checked', 'false');
    });

    activeButton.classList.add('active', 'border-primary', 'ring-2', 'ring-primary/20');
    activeButton.setAttribute('aria-checked', 'true');
}

fontButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        const fontKey = btn.dataset.font; 
        
        let fontValue = `var(--font-${fontKey})`;

        document.documentElement.style.setProperty('--main-font', fontValue);

        updateFontActiveState(btn);

        localStorage.setItem('user-selected-font', fontKey);
    });
});

window.addEventListener('DOMContentLoaded', () => {
    const savedFontKey = localStorage.getItem('user-selected-font') || 'tajawal'; 
    let fontValue = `var(--font-${savedFontKey})`;
    document.documentElement.style.setProperty('--main-font', fontValue);

    const savedButton = document.querySelector(`.font-option[data-font="${savedFontKey}"]`);
    if (savedButton) {
        updateFontActiveState(savedButton);
    }
});