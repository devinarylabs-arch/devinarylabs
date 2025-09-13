AOS.init({ once:true });

new Typed("#typed", {
  strings: ["Websites","Mobile Apps","Digital Solutions"],
  typeSpeed: 70,
  backSpeed: 40,
  loop: true
});

// Navbar scroll effect
$(window).scroll(function(){
  if($(this).scrollTop() > 50){
    $(".navbar").addClass("navbar-solid");
  } else {
    $(".navbar").removeClass("navbar-solid");
  }
});

// Back to top button
$(window).scroll(function(){
  if($(this).scrollTop() > 300){
    $(".back-to-top").fadeIn();
  } else {
    $(".back-to-top").fadeOut();
  }
});
$(".back-to-top").click(function(){
  $("html, body").animate({scrollTop:0}, 600);
  return false;
});
