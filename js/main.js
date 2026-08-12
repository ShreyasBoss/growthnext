$(document).ready(function() {
    // Owl Carousel Initialization
    $('.hero-carousel').owlCarousel({
        loop: true,
        margin: 0,
        nav: true,
        dots: true,
        autoplay: true,
        autoplayTimeout: 5000,
        autoplayHoverPause: true,
        navText: ['<i class="fas fa-arrow-left"></i>', '<i class="fas fa-arrow-right"></i>'],
        responsive: {
            0: {
                items: 1,
                nav: false
            },
            768: {
                items: 1,
                nav: true
            },
            1024: {
                items: 1,
                nav: true
            }
        }
    });

    // Custom Navigation for Hero Carousel
    $('.hero-prev').click(function() {
        $('.hero-carousel').trigger('prev.owl.carousel');
    });

    $('.hero-next').click(function() {
        $('.hero-carousel').trigger('next.owl.carousel');
    });

    // Mobile Menu Toggle
    $('#mobile-menu-btn').click(function() {
        $('#mobile-menu').toggleClass('hidden');
        $(this).find('i').toggleClass('fa-bars fa-times');
    });

    // Close mobile menu when clicking a link
    $('#mobile-menu a').click(function() {
        $('#mobile-menu').addClass('hidden');
        $('#mobile-menu-btn').find('i').removeClass('fa-times').addClass('fa-bars');
    });

    // Header scroll effect
    $(window).scroll(function() {
        if ($(window).scrollTop() > 100) {
            $('#header').addClass('scrolled');
        } else {
            $('#header').removeClass('scrolled');
        }
    });

    // Product Filter Functionality
    $('.filter-btn').click(function() {
        // Remove active class from all buttons
        $('.filter-btn').removeClass('active bg-primary text-white');
        $('.filter-btn').addClass('bg-white text-primary border-2 border-primary');
        
        // Add active class to clicked button
        $(this).addClass('active bg-primary text-white');
        $(this).removeClass('bg-white text-primary border-2 border-primary');
        
        var filter = $(this).data('filter');
        
        if (filter === 'all') {
            // Show all products and category headers
            $('.product-card').fadeIn(300);
            $('.category-header').closest('.mb-16').fadeIn(300);
        } else {
            // Hide all products first
            $('.product-card').fadeOut(200);
            
            // Show only matching products
            $('.product-card[data-category="' + filter + '"]').fadeIn(300);
            
            // Show only matching category header, hide others
            $('.category-header').closest('.mb-16').fadeOut(200);
            $('.category-header[data-category="' + filter + '"]').closest('.mb-16').fadeIn(300);
        }
    });

    // Smooth scroll for anchor links
    $('a[href*="#"]').on('click', function(e) {
        if ($(this).attr('href').indexOf('#') === 0 && $(this).attr('href').length > 1) {
            e.preventDefault();
            var target = $(this.hash);
            if (target.length) {
                $('html, body').animate({
                    scrollTop: target.offset().top - 100
                }, 800);
            }
        }
    });

    // Animation on scroll
    function animateOnScroll() {
        $('.product-card, .bg-cream .rounded-2xl').each(function() {
            var elementTop = $(this).offset().top;
            var elementBottom = elementTop + $(this).outerHeight();
            var viewportTop = $(window).scrollTop();
            var viewportBottom = viewportTop + $(window).height();
            
            if (elementBottom > viewportTop && elementTop < viewportBottom) {
                $(this).addClass('opacity-100 translate-y-0');
                $(this).removeClass('opacity-0 translate-y-10');
            }
        });
    }

    $(window).on('scroll', animateOnScroll);
    animateOnScroll(); // Run on page load

    // Form submission handling
    $('form').on('submit', function(e) {
        e.preventDefault();
        
        // Simple form validation
        var isValid = true;
        $(this).find('input[required], textarea[required]').each(function() {
            if (!$(this).val()) {
                isValid = false;
                $(this).addClass('border-red-500');
            } else {
                $(this).removeClass('border-red-500');
            }
        });
        
        if (isValid) {
            // Show success message (in production, you'd send to server)
            alert('Thank you for your message! We will get back to you soon.');
            $(this).trigger('reset');
        } else {
            alert('Please fill in all required fields.');
        }
    });

    // Counter animation
    function animateCounter() {
        $('.counter-value').each(function() {
            var $this = $(this);
            var countTo = $this.data('count');
            
            if (!$this.hasClass('counted') && isElementInViewport($this)) {
                $this.addClass('counted');
                $({ countNum: 0 }).animate({ countNum: countTo }, {
                    duration: 2000,
                    easing: 'swing',
                    step: function() {
                        $this.text(Math.floor(this.countNum));
                    },
                    complete: function() {
                        $this.text(this.countNum);
                    }
                });
            }
        });
    }

    function isElementInViewport(el) {
        var rect = el.getBoundingClientRect();
        return (
            rect.top >= 0 &&
            rect.left >= 0 &&
            rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
            rect.right <= (window.innerWidth || document.documentElement.clientWidth)
        );
    }

    $(window).on('scroll', animateCounter);
    animateCounter();
});