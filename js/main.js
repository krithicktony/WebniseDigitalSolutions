// var typed = new Typed('.autotype', {
//     // Waits 1000ms after typing "First"
//     strings: ['Front End Developer.', 'Web Developer.','Programmer.'],
//     loop:true,
//     typeSpeed: 150,
//     backSpeed: 200,
//   });
//   AOS.init();
//   const hammenu = document.querySelector('.ham-menu')
//   const navright = document.querySelector('.navright')
//   hammenu.addEventListener('click', () =>{
//     navright.style.display = 'flex'
//     hammenu.classList.toggle('active');
//     navright.classList.toggle('active');
//   })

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
                // arrows: false,
                slidesToShow: 2,
            },
        },
        {
            breakpoint: 480,
            settings: {
                // arrows: false,
                slidesToShow: 1,
            },
        },
    ],
});

AOS.init();


// $('.clients').slick({
//     infinite: true,
//     slidesToShow: 4,
//     slidesToScroll: 1,
//     autoplay: true,
//     autoplaySpeed: 1000,
//     arrows:false,
//   });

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
                // arrows: false,
                slidesToShow: 1,
            },
        },
        {
            breakpoint: 480,
            settings: {
                // arrows: false,
                slidesToShow: 1,
            },
        },
    ],
});