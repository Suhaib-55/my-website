/*==================== MENU SHOW Y HIDDEN ====================*/
const navMenu = document.getElementById('nav-menu'),
    navToggle = document.getElementById('nav-toggle'),
    navClose = document.getElementById('nav-close')
/*===== MENU SHOW =====*/
/* Validate if constant exists */
if (navToggle) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.add('show-menu')
    })
}

/*===== MENU HIDDEN =====*/
/* Validate if constant exists */
if (navClose) {
    navClose.addEventListener('click', () => {
        navMenu.classList.remove('show-menu')
    })
}

/*==================== REMOVE MENU MOBILE ====================*/
const navLink = document.querySelectorAll('.nav__link')

function linkAction() {
    const navMenu = document.getElementById('nav-menu')
    // When we click on each nav__link, we remove the show-menu class
    navMenu.classList.remove('show-menu')
}
navLink.forEach(n => n.addEventListener('click', linkAction))
/*==================== ACCORDION SKILLS ====================*/
const skillsContent = document.getElementsByClassName('skills__content'),
    skillsHeader = document.querySelectorAll('.skills__header')

function toggleSkills() {
    let itemClass = this.parentNode.className

    for (i = 0; i < skillsContent.length; i++) {
        skillsContent[i].className = 'skills__content skills__close'
    }
    if (itemClass === 'skills__content skills__close') {
        this.parentNode.className = 'skills__content skills__open'
    }
}

skillsHeader.forEach((el) => {
    el.addEventListener('click', toggleSkills)
})

/*==================== QUALIFICATION TABS ====================*/


/*==================== SERVICES MODAL ====================*/
const modalViews = document.querySelectorAll('.services__modal'),
    modalBtns = document.querySelectorAll('.services__button'),
    modalCloses = document.querySelectorAll('.services__modal-close')

let modal = function (modalClick) {
    modalViews[modalClick].classList.add('active-modal')
}

modalBtns.forEach((modalBtn, i) => {
    modalBtn.addEventListener('click', () => {
        modal(i)
    })
})

modalCloses.forEach((modalClose) => {
    modalClose.addEventListener('click', () => {
        modalViews.forEach((modalView) => {
            modalView.classList.remove('active-modal')
        })
    })
})

/*==================== PROJECTS MODAL ====================*/
const projectModalViews = document.querySelectorAll('.projects__modal')
const projectModalBtns = document.querySelectorAll('.projects__details-btn')
const projectModalCloses = document.querySelectorAll('.projects__modal-close')

function closeAllProjectModals() {
    projectModalViews.forEach((view) => view.classList.remove('active-modal'))
    document.body.style.overflow = ''
}

function openProjectModal(index) {
    closeAllProjectModals()
    if (projectModalViews[index]) {
        projectModalViews[index].classList.add('active-modal')
        document.body.style.overflow = 'hidden'
    }
}

projectModalBtns.forEach((btn, i) => {
    btn.addEventListener('click', () => openProjectModal(i))
})

projectModalCloses.forEach((closeBtn) => {
    closeBtn.addEventListener('click', closeAllProjectModals)
})

projectModalViews.forEach((overlay) => {
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) closeAllProjectModals()
    })
})

document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return
    const anyOpen = [...projectModalViews].some((v) => v.classList.contains('active-modal'))
    if (anyOpen) closeAllProjectModals()
})

/*==================== PROJECTS GALLERY CAROUSEL ====================*/
const projectCarousels = document.querySelectorAll('.projects__carousel')

projectCarousels.forEach((carousel) => {
    const gallery = carousel.querySelector('.projects__modal-gallery--food')
    const prevBtn = carousel.querySelector('.projects__gallery-prev')
    const nextBtn = carousel.querySelector('.projects__gallery-next')
    const dotsContainer = carousel.parentElement.querySelector('.projects__gallery-dots')

    if (!gallery || !prevBtn || !nextBtn) return

    const slides = Array.from(gallery.querySelectorAll('.projects__shot'))
    let currentIndex = 0

    const dots = []
    if (dotsContainer) {
        dotsContainer.innerHTML = ''
        slides.forEach((_, idx) => {
            const dot = document.createElement('span')
            dot.className = 'projects__gallery-dot'
            if (idx === 0) dot.classList.add('is-active')
            dotsContainer.appendChild(dot)
            dots.push(dot)
        })
    }

    const updateGallery = () => {
        const firstSlide = slides[0]
        if (!firstSlide) return

        const galleryStyles = getComputedStyle(gallery)
        const gap = parseFloat(galleryStyles.columnGap || galleryStyles.gap || '0')
        const step = firstSlide.getBoundingClientRect().width + gap
        const maxOffset = Math.max(gallery.scrollWidth - carousel.clientWidth, 0)
        const maxIndex = step > 0 ? Math.ceil(maxOffset / step) : 0

        if (currentIndex < 0) currentIndex = 0
        if (currentIndex > maxIndex) currentIndex = maxIndex

        const offset = Math.min(currentIndex * step, maxOffset)
        gallery.style.transform = `translateX(-${offset}px)`

        prevBtn.disabled = currentIndex === 0
        nextBtn.disabled = currentIndex === maxIndex
        dots.forEach((dot, idx) => dot.classList.toggle('is-active', idx === currentIndex))
    }

    prevBtn.addEventListener('click', () => {
        currentIndex -= 1
        updateGallery()
    })

    nextBtn.addEventListener('click', () => {
        currentIndex += 1
        updateGallery()
    })

    window.addEventListener('resize', updateGallery)
    updateGallery()
})

/*==================== CERTIFICATES SWIPER ====================*/
const certificateSwiperEl = document.querySelector('.certificate__swiper')
if (certificateSwiperEl) {
    new Swiper('.certificate__swiper', {
        cssMode: true,
        loop: false,
        slidesPerView: 1,
        spaceBetween: 32,
        grabCursor: true,
        navigation: {
            nextEl: '.certificate__swiper .swiper-button-next',
            prevEl: '.certificate__swiper .swiper-button-prev',
        },
        pagination: {
            el: '.certificate__swiper .swiper-pagination',
            clickable: true,
        },
    })
}

/*==================== SCROLL SECTIONS ACTIVE LINK ====================*/
const sections = document.querySelectorAll('section[id]')

function scrollActive(){
    const scrollY = window.pageYOffset

    sections.forEach(current =>{
        const sectionHeight = current.offsetHeight
        const sectionTop = current.offsetTop - 50;
        sectionId = current.getAttribute('id')

        if(scrollY > sectionTop && scrollY <= sectionTop + sectionHeight){
            document.querySelector('.nav__menu a[href*=' + sectionId + ']').classList.add('active-link')
        }else{
            document.querySelector('.nav__menu a[href*=' + sectionId + ']').classList.remove('active-link')
        }
    })
}
window.addEventListener('scroll', scrollActive)

/*==================== CHANGE BACKGROUND HEADER ====================*/
function scrollHeader(){
    const nav = document.getElementById('header')
    // When the scroll is greater than 200 viewport height, add the scroll-header class to the header tag
    if(this.scrollY >= 80) nav.classList.add('scroll-header'); else nav.classList.remove('scroll-header')
}
window.addEventListener('scroll', scrollHeader)


/*==================== SHOW SCROLL UP ====================*/
function scrollUp(){
    const scrollUp = document.getElementById('scroll-up');
    // When the scroll is higher than 560 viewport height, add the show-scroll class to the a tag with the scroll-top class
    if(this.scrollY >= 560) scrollUp.classList.add('show-scroll'); else scrollUp.classList.remove('show-scroll')
}
window.addEventListener('scroll', scrollUp)


/*==================== DARK LIGHT THEME ====================*/ 
const themeButton = document.getElementById('theme-button')
const darkTheme = 'dark-theme'
const iconTheme = 'uil-sun'

// Previously selected topic (if user selected)
const selectedTheme = localStorage.getItem('selected-theme')
const selectedIcon = localStorage.getItem('selected-icon')

// We obtain the current theme that the interface has by validating the dark-theme class
const getCurrentTheme = () => document.body.classList.contains(darkTheme) ? 'dark' : 'light'
const getCurrentIcon = () => themeButton.classList.contains(iconTheme) ? 'uil-moon' : 'uil-sun'

// We validate if the user previously chose a topic
if (selectedTheme) {
  // If the validation is fulfilled, we ask what the issue was to know if we activated or deactivated the dark
  document.body.classList[selectedTheme === 'dark' ? 'add' : 'remove'](darkTheme)
  themeButton.classList[selectedIcon === 'uil-moon' ? 'add' : 'remove'](iconTheme)
}

// Activate / deactivate the theme manually with the button
themeButton.addEventListener('click', () => {
    // Add or remove the dark / icon theme
    document.body.classList.toggle(darkTheme)
    themeButton.classList.toggle(iconTheme)
    // We save the theme and the current icon that the user chose
    localStorage.setItem('selected-theme', getCurrentTheme())
    localStorage.setItem('selected-icon', getCurrentIcon())
})