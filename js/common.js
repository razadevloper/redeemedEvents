jQuery(document).ready(function ($) {
  // document start

  // Navbar
  $("<span class='clickD'></span>").insertAfter(
    ".navbar-nav li.menu-item-has-children > a"
  );
  $(".navbar-nav li .clickD").click(function (e) {
    e.preventDefault();
    var $this = $(this);
    if ($this.next().hasClass("show")) {
      $this.next().removeClass("show");
      $this.removeClass("toggled");
    } else {
      $this.parent().parent().find(".sub-menu").removeClass("show");
      $this.parent().parent().find(".toggled").removeClass("toggled");
      $this.next().toggleClass("show");
      $this.toggleClass("toggled");
    }
  });

  $(window).on("resize", function () {
    if ($(this).width() < 1025) {
      $("html").click(function () {
        $(".navbar-nav li .clickD").removeClass("toggled");
        $(".toggled").removeClass("toggled");
        $(".sub-menu").removeClass("show");
      });
      $(document).click(function () {
        $(".navbar-nav li .clickD").removeClass("toggled");
        $(".toggled").removeClass("toggled");
        $(".sub-menu").removeClass("show");
      });
      $(".navbar-nav").click(function (e) {
        e.stopPropagation();
      });
    }
  });
  // Navbar end

  /* ===== For menu animation === */
  $(".navbar-toggler").click(function () {
    $(".navbar-toggler").toggleClass("open");
    $(".navbar-toggler .stick").toggleClass("open");
    $("body,html").toggleClass("open-nav");
  });

  // Navbar end

  // Sticky Nav
  /*
        $(window).scroll(function() {     
            var scroll = $(window).scrollTop();     
            if (scroll > 0) { 
                $(".main-head").addClass("fixed"); 
            } 
            else {
            $(".main-head").removeClass("fixed"); 
            }
        })
    */

  // back to top
  if ($("#scroll").length) {
    $(window).scroll(function () {
      if ($(this).scrollTop() > 200) {
        $("#scroll").fadeIn(200);
      } else {
        $("#scroll").fadeOut(200);
      }
    });
    $("#scroll").click(function () {
      $("html, body").animate({ scrollTop: 0 }, 500);
      return false;
    });
  }

  $(".f-artist-alider").slick({
    dots: false,
    infinite: true,
    arrows: true,
    speed: 300,
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: true,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 3,
          infinite: true,
          dots: false,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
      // You can unslick at a given breakpoint now by adding:
      // settings: "unslick"
      // instead of a settings object
    ],
  });



  $('.thumb-slider-box').slick({
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    fade: true,
    prevArrow: false,
    nextArrow: false,
    asNavFor: '.thumb-nav-slider'
  });
  $('.thumb-nav-slider').slick({
    slidesToShow: 4,
    slidesToScroll: 1,
    asNavFor: '.thumb-slider-box',
    dots: false,
    centerMode: false,
    focusOnSelect: true,
    prevArrow: false,
    nextArrow: false,
  });

  $(".partner-slider").slick({
    dots: false,
    infinite: true,
    arrows: false,
    speed: 300,
    slidesToShow: 7,
    slidesToScroll: 1,
    autoplay: true,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 3,
          infinite: true,
          dots: false,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
      // You can unslick at a given breakpoint now by adding:
      // settings: "unslick"
      // instead of a settings object
    ],
  });
  // one page scroll section
  /*
    jQuery(function($){
        var topMenuHeight = $(".main-head").outerHeight();
        $(".navbar-collapse").menuScroll(topMenuHeight);
      });
      
      // COPY THE FOLLOWING FUNCTION INTO ANY SCRIPTS
      jQuery.fn.extend({
          menuScroll: function(offset) {
          // Declare all global variables
              var topMenu = this;
          var topOffset = offset ? offset : 0;
              var menuItems = $(topMenu).find('a[href*="#"]');
              var lastId;
        
          // Save all menu items into scrollItems array
              var scrollItems = $(menuItems).map(function() {
                  var item = $($(this).attr("href"));
                  if (item.length) {
                      return item;
                  }
              });
      
          // When the menu item is clicked, get the #id from the href value, then scroll to the #id element
              $(topMenu).on("click", 'a[href*="#"]', function(e){
                  var href = $(this).attr("href");
                  
                  var offsetTop = href === "#" ? 0 : $(href).offset().top-topOffset;
      
                  $('html, body').stop().animate({ 
                      scrollTop: offsetTop
                  }, 300);
                  e.preventDefault();
      
              });
          
          // When page is scrolled
              $(window).scroll(function(){
                  var nm = $("html").scrollTop();
                  var nw = $("body").scrollTop();
                  var fromTop = (nm > nw ? nm : nw)+topOffset + 10;
      
            
            // When the page pass one #id section, return all passed sections to scrollItems and save them into new array current
                  var current = $(scrollItems).map(function(){
                      if ($(this).offset().top <= fromTop && $(this).offset().top + (this).height() > fromTop)
                      return this;
                  });
            
            // Get the most recent passed section from current array
                  current = current[current.length-1];
                  var id = current && current.length ? current[0].id : "";
                  if (lastId !== id) {
                      lastId = id;
                      // Set/remove active class
                      $(menuItems)
                      .parent().removeClass("current-menu-item")
                      .end().filter("[href='#"+id+"']").parent().addClass("current-menu-item");
                  }      
      
              });
          }
      });
        
    
    */
  var target_date = new Date().getTime() + 2000 * 3600 * 36;
  var days, hours, minutes, seconds;

  var countdown = document.getElementById("tiles");

  getCountdown();

  setInterval(function () {
    getCountdown();
  }, 1000);

  function getCountdown() {
    var current_date = new Date().getTime();
    var seconds_left = (target_date - current_date) / 1000;

    days = pad(parseInt(seconds_left / 86400));
    seconds_left = seconds_left % 86400;

    hours = pad(parseInt(seconds_left / 3600));
    seconds_left = seconds_left % 3600;

    minutes = pad(parseInt(seconds_left / 60));
    seconds = pad(parseInt(seconds_left % 60));

    // format countdown string + set tag value
    countdown.innerHTML =
      "<span>" +
      days +
      "</span><span>" +
      hours +
      "</span><span>" +
      minutes +
      "</span><span>" +
      seconds +
      "</span>";
  }

  function pad(n) {
    return (n < 10 ? "0" : "") + n;
  }

  $('.accordion-button').on('click', function () {
    if ($(this).parent().hasClass("active")) {
      $(this).parent().removeClass("active");
    } else {
      $(".accordion-item").removeClass("active");
      $(this).parent().removeClass("active");
      $(this).parent().addClass("active").find(".accordion-item");
    }
  });




  // document end
  Fancybox.bind("[data-fancybox]", {
    // Your custom options
  });

});
