AOS.init({
    duration: 1000,
});

const banner_list = new Swiper(".banner_list", {
    loop: true, //반복
    pagination: {
        el: ".swiper-pagination",
        type: "progressbar", // 버튼 종류 설정..(bullet)        
    },
});

const best_list = new Swiper(".best_list", {
    slidesPerView: 1.5,
    spaceBetween: 20,
    breakpoints: {
        750: {
            slidesPerView: 2,
            spaceBetween: 30,
        },
        1200: {
            slidesPerView: 4,
            spaceBetween: 40,
        },
    },

    centeredSlides: true,
    loop: true,
    autoplay: {
        delay: 3000,
        disableOnInteraction: false,
    }
});