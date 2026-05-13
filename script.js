
document.addEventListener('DOMContentLoaded', () => {
    const starField = document.getElementById('stars-field');
    const count = 300; 

    for (let i = 0; i < count; i++) {
        const star = document.createElement('span');
        star.className = 'star';
        star.innerHTML = '✦';
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        star.style.fontSize = (Math.random() * 15 + 5) + 'px';
        star.style.opacity = Math.random();
        starField.appendChild(star);
    }

    setTimeout(() => {
        document.getElementById('preloader').style.transform = 'translateY(-100%)';
    }, 3000); 
});
document.addEventListener('DOMContentLoaded', () => {
    
    const navButtons = document.querySelectorAll('.nav-btn');
    
    navButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault(); 
            navButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            console.log(`SPA: Перехід до "${btn.innerText}"`);
        });
    });

    const stars = document.querySelectorAll('.star');
    const heroTitle = document.querySelector('.hero-main-title');

    heroTitle.addEventListener('mouseenter', () => {
        stars.forEach(s => s.style.animationDuration = '0.8s');
    });

    heroTitle.addEventListener('mouseleave', () => {
        stars.forEach(s => s.style.animationDuration = '2.5s');
    });
    const actionButtons = document.querySelectorAll('.btn-action');
    actionButtons.forEach(btn => {
        btn.addEventListener('mousedown', () => btn.style.transform = 'scale(0.95)');
        btn.addEventListener('mouseup', () => btn.style.transform = 'scale(1)');
    });

    console.log("MariSpace Framework: Активовано!");
});
document.addEventListener('DOMContentLoaded', () => {
    const paws = document.querySelectorAll('.paw-img');
    
    paws.forEach((paw, index) => {
        paw.addEventListener('mouseenter', () => {
            for (let i = index + 1; i < paws.length; i++) {
                paws[i].style.transform = 'translateX(10px)';
            }
            for (let i = 0; i < index; i++) {
                paws[i].style.transform = 'translateX(-10px)';
            }
        });

        paw.addEventListener('mouseleave', () => {
            paws.forEach(p => {
                p.style.transform = 'translateX(0)';
            });
        });
    });
});
document.addEventListener('DOMContentLoaded', () => {
    const stats = document.querySelectorAll('.stat-number');
    
    const animateNumbers = () => {
        stats.forEach(stat => {
            if (stat.dataset.isSymbol) return; 

            const target = +stat.dataset.target;
            const suffix = stat.dataset.suffix || "";
            const duration = 3000; 
            const frameRate = 60;  
            const totalFrames = (duration / 1000) * frameRate;
            let currentFrame = 0;

            const update = () => {
                currentFrame++;
                
                const progress = currentFrame / totalFrames;
                const easeOutProgress = 1 - Math.pow(1 - progress, 3);
                const currentValue = Math.ceil(easeOutProgress * target);
                stat.innerText = currentValue.toLocaleString('uk-UA') + suffix;
                if (currentFrame < totalFrames) {
                    requestAnimationFrame(update); 
                } else {
                    stat.innerText = target.toLocaleString('uk-UA') + suffix;
                }
            };

            update();
        });
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateNumbers();
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    const statsSection = document.querySelector('.stats-section');
    if (statsSection) observer.observe(statsSection);
});
let currentSlide = 0;

function moveSlide(direction) {
    const track = document.getElementById('sliderTrack');
    const cards = document.querySelectorAll('.course-item');
    const dots = document.querySelectorAll('.dot');
    const cardFullWidth = cards[0].offsetWidth + 30; 
    currentSlide += direction;
    const maxSlides = cards.length - 3; 
    
    if (currentSlide < 0) currentSlide = 0;
    if (currentSlide > maxSlides) currentSlide = maxSlides;

    track.style.transform = `translateX(-${currentSlide * cardFullWidth}px)`;

    dots.forEach((dot, index) => {
        dot.classList.remove('active');
        if (index === currentSlide) {
            dot.classList.add('active');
        }
    });
}
const revTrack = document.getElementById('reviewsTrack');
const revNext = document.getElementById('revNext');
const revPrev = document.getElementById('revPrev');

let revIndex = 0;

revNext.addEventListener('click', () => {
    const cardsCount = revTrack.children.length;
    if (revIndex < cardsCount - 1) {
        revIndex++;
        updateRevSlider();
    }
});

revPrev.addEventListener('click', () => {
    if (revIndex > 0) {
        revIndex--;
        updateRevSlider();
    }
});

function updateRevSlider() {
    const offset = revIndex * (440 + 30); 
    revTrack.style.transform = `translateX(-${offset}px)`;
}
let currentReview = 0;

function moveReview(direction) {
    const track = document.getElementById('reviewTrack');
    const cards = document.querySelectorAll('.review-card');
    const cardWidth = cards[0].offsetWidth + 30; 
    
    currentReview += direction;
    
    const maxReviews = cards.length - 3;
    if (currentReview < 0) currentReview = 0;
    if (currentReview > maxReviews) currentReview = maxReviews;
    
    track.style.transform = `translateX(-${currentReview * cardWidth}px)`;
}
    document.querySelectorAll('.faq-item').forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', () => {
            document.querySelectorAll('.faq-item').forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                }
            });

            item.classList.toggle('active');
        });
    });
function showPage(pageId) {
    document.querySelectorAll('.spa-page, .page-section').forEach(page => {
        page.style.display = 'none';
    });
    const targetPage = document.getElementById(pageId);
    if (targetPage) {
        targetPage.style.display = 'block';
    }

    const header = document.querySelector('.marispace-header');
    if (header) {
        if (pageId === 'courses-page') {
            header.classList.add('ct-marispace-header');
        } else {
            header.classList.remove('ct-marispace-header');
        }
    }
    document.querySelectorAll('.ct-nav-btn, .nav-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    if (pageId === 'home-page') {
        document.getElementById('btn-home')?.classList.add('active');
    } 
    else if (pageId === 'courses-page') { 
        document.getElementById('btn-courses')?.classList.add('active');
    }
    else if (pageId === 'about-page') { 
        document.getElementById('btn-about')?.classList.add('active');
    }
    else if (pageId === 'contacts-page') {
        document.getElementById('btn-contacts')?.classList.add('active');
    }

    window.scrollTo(0, 0);
}
    window.scrollTo(0, 0);

function filterCourses() {
    const searchValue = document.getElementById('course-search-input').value.toLowerCase();
    const cards = document.querySelectorAll('.course-card');
    cards.forEach(card => {
        const courseName = card.getAttribute('data-name').toLowerCase();
        const courseCat = card.getAttribute('data-category').toLowerCase();


        if (courseName.includes(searchValue) || courseCat.includes(searchValue)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
}

document.getElementById('course-search-input').addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
        filterCourses();
    }
});
function handlePriceChange(value) {
    const slider = document.getElementById('price-slider');
    const priceDisplay = document.getElementById('current-price');
    priceDisplay.textContent = value;
    const min = slider.min || 0;
    const max = slider.max || 2000;
    const percentage = ((value - min) / (max - min)) * 100;
    slider.style.background = `linear-gradient(to right, #FF7AAC ${percentage}%, #E0E0E0 ${percentage}%)`;
}

document.addEventListener('DOMContentLoaded', function() {
    const slider = document.getElementById('price-slider');
    if (slider) {
        handlePriceChange(slider.value);
    }
});
document.addEventListener('DOMContentLoaded', () => {
    const steps = document.querySelectorAll('.step-item');
    const mainImg = document.getElementById('changing-illustration');

    const observerOptions = {
        root: null,
        rootMargin: '-20% 0px -60% 0px', 
        threshold: 0.5
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                steps.forEach(s => s.classList.remove('active'));
                entry.target.classList.add('active');
                const newImg = entry.target.getAttribute('data-img');
                
                mainImg.classList.add('fade-out');
                setTimeout(() => {
                    mainImg.src = newImg;
                    mainImg.classList.remove('fade-out');
                    mainImg.classList.add('fade-in');
                }, 300);
            }
        });
    }, observerOptions);

    steps.forEach(step => observer.observe(step));
});
window.addEventListener('scroll', () => {
    const timeline = document.querySelector('.about-timeline');
    if (!timeline) return; 

    const progressLine = document.getElementById('progress-line');
    const items = document.querySelectorAll('.timeline-item');
    
    const rect = timeline.getBoundingClientRect();
    const windowHeight = window.innerHeight;
    
    let progress = (windowHeight / 2 - rect.top) / rect.height * 100;
    progress = Math.max(0, Math.min(100, progress));
    
    if (progressLine) progressLine.style.height = `${progress}%`;

    items.forEach(item => {
        const itemTop = item.getBoundingClientRect().top;
        if (itemTop < windowHeight / 2) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });
});
const contactForm = document.getElementById('contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = contactForm.querySelector('.btn-submit');
        btn.innerText = "ВІДПРАВЛЯЄМО...";
        btn.style.opacity = "0.7";

        setTimeout(() => {
            alert("Дякуємо! Ваше повідомлення надіслано.");
            contactForm.reset();
            btn.innerText = "ВІДПРАВИТИ";
            btn.style.opacity = "1";
        }, 1500);
    });
}
