import 'swiper/css';
import 'swiper/css/pagination';
import Swiper from 'swiper';

const swiper = new Swiper('.swiper', {
  freeMode: true,
  slidesPerView: 'auto',
  spaceBetween: 10,
  pagination: {
    el: '.swiper-pagination',
    clickable: true,
  },
});


