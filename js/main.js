

const hammenu = document.querySelector('.ham-menu')
const navright = document.querySelector('.navright')
hammenu.addEventListener('click', () =>{
  navright.style.display = 'flex'
  hammenu.classList.toggle('active');
  navright.classList.toggle('active');
})
$(".single-item").slick({
    slidesToShow: 1,
    arrows: false,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    Infinity:true,
    responsive: [
        {
            breakpoint: 768,
            settings: {
                slidesToShow: 2,
            },
        },
        {
            breakpoint: 480,
            settings: {
                slidesToShow: 1,
            },
        },
    ],
});

AOS.init();

$(".Single-item").slick({
    slidesToShow: 1,
    arrows: false,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    Infinity:true,
    responsive: [
        {
            breakpoint: 768,
            settings: {
                slidesToShow: 1,
            },
        },
        {
            breakpoint: 480,
            settings: {
                slidesToShow: 1,
            },
        },
    ],
});