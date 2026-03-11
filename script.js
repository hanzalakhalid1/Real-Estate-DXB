(function () {
    // Problem-Solution Slider
    var currentSlide = 0;
    var cards = document.querySelectorAll('.problem-solution-card');
    var tabs = document.querySelectorAll('.problem-tab');
    var totalSlides = cards.length;

    var tabsContainer = document.querySelector('.problem-tabs');

    function scrollTabToCenter(tab) {
        var containerWidth = tabsContainer.offsetWidth;
        var tabLeft = tab.offsetLeft;
        var tabWidth = tab.offsetWidth;
        var scrollPos = tabLeft - (containerWidth / 2) + (tabWidth / 2);
        tabsContainer.scrollTo({ left: scrollPos, behavior: 'smooth' });
    }

    function goToSlide(index) {
        if (index < 0) index = totalSlides - 1;
        if (index >= totalSlides) index = 0;
        currentSlide = index;

        cards.forEach(function (card) {
            card.classList.remove('active');
        });
        tabs.forEach(function (tab) {
            tab.classList.remove('active');
        });

        cards[currentSlide].classList.add('active');
        tabs[currentSlide].classList.add('active');
        scrollTabToCenter(tabs[currentSlide]);
    }

    document.getElementById('sliderPrev').addEventListener('click', function () {
        goToSlide(currentSlide - 1);
    });

    document.getElementById('sliderNext').addEventListener('click', function () {
        goToSlide(currentSlide + 1);
    });

    tabs.forEach(function (tab) {
        tab.addEventListener('click', function () {
            goToSlide(parseInt(this.getAttribute('data-slide')));
        });
    });

    // Center the initial active tab on page load
    scrollTabToCenter(tabs[currentSlide]);
})();

// Services Section Tabs
(function () {
    var serviceTabs = document.querySelectorAll('.service-tab');
    var servicePanels = document.querySelectorAll('.service-panel');

    function showServicePanel(index) {
        servicePanels.forEach(function (panel) {
            panel.classList.remove('active');
        });
        serviceTabs.forEach(function (tab) {
            tab.classList.remove('active');
        });

        servicePanels[index].classList.add('active');
        serviceTabs[index].classList.add('active');
    }

    serviceTabs.forEach(function (tab) {
        tab.addEventListener('click', function () {
            showServicePanel(parseInt(this.getAttribute('data-service')));
        });
    });
})();

// Sticky detection for service tabs
(function () {
    var tabsBar = document.querySelector('.services-tabs');
    if (!tabsBar) return;

    var sentinel = document.createElement('div');
    sentinel.className = 'services-tabs-sentinel';
    tabsBar.parentNode.insertBefore(sentinel, tabsBar);

    var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (!entry.isIntersecting) {
                tabsBar.classList.add('is-sticky');
            } else {
                tabsBar.classList.remove('is-sticky');
            }
        });
    }, { threshold: 0 });

    observer.observe(sentinel);
})();

// YouTube Short Card – Click to Play
(function () {
    var cards = document.querySelectorAll('.yt-short-card');
    if (!cards.length) return;

    cards.forEach(function (card) {
        card.addEventListener('click', function () {
            if (card.classList.contains('playing')) return;

            var videoId = card.getAttribute('data-video-id');
            var iframe = document.createElement('iframe');
            iframe.className = 'yt-short-iframe';
            iframe.src = 'https://www.youtube.com/embed/' + videoId + '?autoplay=1&loop=1&playlist=' + videoId + '&rel=0&modestbranding=1';
            iframe.allow = 'autoplay; encrypted-media; picture-in-picture';
            iframe.allowFullscreen = true;
            iframe.setAttribute('frameborder', '0');

            card.classList.add('playing');
            card.appendChild(iframe);
        });
    });
})();

// Video Showcase – Click to Play
(function () {
    var playBtn = document.getElementById('videoPlayBtn');
    if (!playBtn) return;

    playBtn.addEventListener('click', function () {
        var section = document.getElementById('video-showcase');
        var videoId = section.getAttribute('data-video-id');
        var thumbnailContainer = document.getElementById('videoThumbnailContainer');
        var iframeContainer = document.getElementById('videoIframeContainer');
        var iframe = document.getElementById('showcaseVideoIframe');

        iframe.src = 'https://www.youtube.com/embed/' + videoId + '?autoplay=1&rel=0&modestbranding=1';
        thumbnailContainer.style.display = 'none';
        iframeContainer.style.display = 'block';
    });
})();

// Testimonial Modal – Open / Close
(function () {
    var triggers = document.querySelectorAll('[data-modal]');
    if (!triggers.length) return;

    triggers.forEach(function (trigger) {
        trigger.addEventListener('click', function (e) {
            e.preventDefault();
            var modalId = this.getAttribute('data-modal');
            var modal = document.getElementById(modalId);
            if (modal) {
                modal.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
        });
    });

    // Close buttons
    var closeBtns = document.querySelectorAll('.testimonial-modal-close');
    closeBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
            var overlay = this.closest('.testimonial-modal-overlay');
            overlay.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    // Click on overlay backdrop to close
    var overlays = document.querySelectorAll('.testimonial-modal-overlay');
    overlays.forEach(function (overlay) {
        overlay.addEventListener('click', function (e) {
            if (e.target === overlay) {
                overlay.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    });

    // Escape key to close
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
            overlays.forEach(function (overlay) {
                if (overlay.classList.contains('active')) {
                    overlay.classList.remove('active');
                    document.body.style.overflow = '';
                }
            });
        }
    });
})();
