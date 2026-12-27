//menu toggle
$(".c-menuIcon").on("click", function () {
  $(this).toggleClass("active");
  if ($(this).hasClass("active")) {
    $(".c-header__group").addClass("active");
  } else {
    $(".c-header__group").removeClass("active");
  }
});
//Header
$(function () {
  $(window).scroll(function () {
    if ($(this).scrollTop() > $(window).height() / 3) {
      $(".c-header--top").addClass("active");
    } else {
      $(".c-header--top").removeClass("active");
    }
  });
});


// SMOOTH SCROLL
$(function () {
  var headerHeight = $("#header").outerHeight();
  var urlHash = location.hash;
  if (urlHash) {
    $("body,html").stop().scrollTop(0);
    setTimeout(function () {
      var target = $(urlHash);
      if (target) {
        var position = target.offset().top - headerHeight;
        $("body,html").stop().animate({ scrollTop: position }, 500);
      }
    }, 100);
  }
});
// ANIMATION
$(function () {
  function animationProcess() {
    var item = "leff";

    // Run animation in the main visual immediately after the site load
    $(
      ".c-mainvisual .effect_box_up, .c-mainvisual .effect_box_spot, .c-mainvisual .effect_box_left, .c-mainvisual .effect_box_right, .c-mainvisual .effect_curtain, .c-mainvisual .effect_flip_down, effect_scaled_x"
    ).addClass(item);

    var winHeight = $(window).height();

    var $itemSec = $(
      ".effect_box_up, .effect_box_spot, .effect_scaled_x, .effect_flip_down, .effect_box_left, .effect_box_right, .effect_curtain"
    );
    $itemSec.each(function (i) {
      if (
        $(window).scrollTop() + (winHeight - winHeight / 5) >
          $itemSec.eq(i).offset().top &&
        !$itemSec.eq(i).hasClass(item)
      ) {
        $(this).addClass(item).dequeue();
      }
    });
  }
  if (document.readyState === "complete") {
    animationProcess();
    $(window).on("scroll", animationProcess);
  } else {
    $(window).on("load scroll", animationProcess);
  }
});
// PARALLAX
$(function () {
  if (window.universalParallax) {
    new universalParallax().init({
      speed: 8.0,
    });
  }
});

//Scroll
jQuery(function($) {
  const $scrool = $('.c-scrolldown');
  $(window).scroll(function () {
    if($(window).scrollTop() < ($(window).height() / 2) ){
      $scrool.removeClass('toTop');
      $scrool.attr('href','#toFooter');
    }
    else {
      $scrool.attr('href','#toTop');
      $scrool.addClass('toTop');
    }
  });
});

//Loading
$(window).on('load',function() {
  $('.c-loading').removeClass('open');
  setTimeout(function() { 
    $('.c-socials').removeClass('hide');
   }, 500);
});

// =====================================================
// SLIDER
// =====================================================
$(function () {

  // Check Swiper tồn tại
  if (!window.Swiper) return;

  /**
   * -----------------------------------------------------
   * BASE CONFIG
   * -----------------------------------------------------
   */
  const SWIPER_BASE_CONFIG = {
    loop: true,
    allowTouchMove: false,
    speed: 1500,
    autoplay: {
      delay: 3000,
      disableOnInteraction: true,
    },
  };

  /**
   * -----------------------------------------------------
   * INIT SWIPER FUNCTION
   * -----------------------------------------------------
   * @param {String} selector
   * @param {Object} options
   * -----------------------------------------------------
   */
  function initSwiper(selector, options = {}) {
    if (!$(selector).length) return null;

    return new Swiper(selector, {
      ...SWIPER_BASE_CONFIG,
      ...options,
    });
  }

  /**
   * -----------------------------------------------------
   * MAIN VISUAL SLIDER
   * -----------------------------------------------------
   */
  initSwiper(".c-mainvisual__slider", {
    effect: "fade",
    speed: 1000,
    autoplay: {
      delay: 2100,
      disableOnInteraction: true,
    },
  });

  /**
   * -----------------------------------------------------
   * INFO SLIDER
   * -----------------------------------------------------
   */
  initSwiper(".c-info__slider", {
    slidesPerView: 1,
    spaceBetween: 10,
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
  });

  /**
   * -----------------------------------------------------
   * CARD SLIDER
   * -----------------------------------------------------
   */
  initSwiper(".card-slider", {
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
    breakpoints: {
      0: {
        slidesPerView: 1,
        spaceBetween: 10,
        loop: true,
      },
      769: {
        slidesPerView: 2,
        spaceBetween: 30,
      },
      1200: {
        loop: false,
        slidesPerView: 3,
        spaceBetween: 40,
      },
    },
  });

  /**
   * -----------------------------------------------------
   * BLOCK 3 SLIDER
   * -----------------------------------------------------
   */
  initSwiper(".block3-slider", {
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
    breakpoints: {
      0: {
        slidesPerView: 1,
        spaceBetween: 10,
        loop: true,
      },
      769: {
        loop: false,
        slidesPerView: 2,
        spaceBetween: 40,
      },
    },
  });


});


 var inside__slider = new Swiper(".c-inside__slider", {
      loop: true,
      allowTouchMove: false,
      autoplay: true,
      slidesPerView: 1,
      speed: 1500,
      spaceBetween: 10,
      pagination: {
        el: ".swiper-pagination",
        clickable: true
      },
      navigation: {
        enabled: true,
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev'
      },
    });
