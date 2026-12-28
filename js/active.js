(function($) {
    'use strict';

    var browserWindow = $(window);

    // :: Preloader Active Code
    browserWindow.on('load', function() {
        $('#preloader').fadeOut('slow', function() {
            $(this).remove();
        });
    });

    // :: logo home button
    $("#logo").click(function() {
        $("html").animate({
            scrollTop: 0
        }, "slow");
    });

    // ::ScrollUp Active Code
    if ($.fn.scrollUp) {
        browserWindow.scrollUp({
            scrollSpeed: 1500,
            scrollText: '<i class="fa fa-angle-up"></i>'
        });
    }

    // :: Sticky Active Code
    browserWindow.on('scroll', function() {
        if (browserWindow.scrollTop() > 0) {
            $('.header-area').addClass('sticky');
        } else {
            $('.header-area').removeClass('sticky');
        }
    });

    // :: wow Active Code
    if (browserWindow.width() > 767) {
        new WOW().init();
    }

    // :: onePageNav Active Code
    if ($.fn.onePageNav) {
        $('#Menu').onePageNav({
            currentClass: 'active',
            scrollSpeed: 2000,
            easing: 'easeOutQuad'
        });
    }

    // :: Copyright Year
    var newDate = new Date();
    newDate.setDate(newDate.getDate() + 1);

    //or insert it via javascript
    document.getElementById('displayDate').innerHTML = newDate.getFullYear();


})(jQuery);
