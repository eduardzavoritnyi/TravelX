import mobileNav from './modules/mobile-nav.js';
mobileNav();


const swiper = new Swiper(".header-slider", {
  effect: "fade",
  freeMode: true,
  centeredSlides: true,
  speed: 1000,
  direction: 'vertical',

  loop: true,
  pagination: {
    el: '.swiper-pagination',
    type: 'fraction',
    formatFractionCurrent: function (number) {
      return '0' + (number);
    },
    formatFractionTotal: function (number) {
      return '0' + (number);
    }

  },


  scrollbar: {
    el: '.js-swiper-scrollbar',
    draggable: true,
    snapOnRelease: true

  },


  autoplay: {
    delay: 3500,
    disableOnInteraction: false,
  },

  navigation: {
    nextEl: ".swiper-button-right",
    prevEl: ".swiper-button-left"
  }


});


// import isAvifWebp from 'avif-webp-checker';
// isAvifWebp({ mode: 'webp' });