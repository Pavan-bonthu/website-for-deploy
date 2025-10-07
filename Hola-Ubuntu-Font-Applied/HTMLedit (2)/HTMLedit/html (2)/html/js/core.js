(function ($) {
    "use strict";

	function heroSliderActive($scope, $) {
		if ($('.hero-slider-wrap').length > 0 ) {
			var swiper2 = new Swiper(".hero-slider-wrap", {
				loop: true,
				speed: 1000,
				effect: 'fade',
				slidesPerView: 1,
				spaceBetween: 1,
				roundLengths: true,
				pagination: {
					el: ".hero-main-pagination",
					clickable: true,
				},
				on: {
					slideChangeTransitionStart: function () {
						splitTextFunction(this.el);
					}
				}
			});
		};
		function splitTextFunction(sliderDOM) {
			const slideActive = sliderDOM.querySelector(".swiper-slide-active");
			const slideCaption = slideActive.querySelector(".art-banner-text .slider_title");
			const oldActive = sliderDOM.querySelectorAll(".swiper-slide-prev, .swiper-slide-duplicate-prev");
			const oldCaptions = Array.from(oldActive).map(slide => slide.querySelector(".art-banner-text .slider_title"));
	
			gsap.set(oldCaptions, { autoAlpha: 0 });
			gsap.set(slideCaption, { autoAlpha: 1 });
			const split = new SplitText(slideCaption, { type: "words,chars,lines" });
	
			gsap.from(split.chars, {
				opacity: 0,
				x: 50,
				ease: "back",
				duration: 1,
				delay: 0.5,
				stagger: {
					from: "start",
					each: 0.01
				},
				onComplete: function() {
					split.revert();
				}
			});
		}
		splitTextFunction(document.querySelector(".hero-slider-wrap"));
	}
    

    function content_ready_scripts() {
		$('[data-background]').each(function() {
			$(this).css('background-image', 'url('+ $(this).attr('data-background') + ')');
		});

        gsap.to(".feh-exper-3-area", {
            scrollTrigger: {
              trigger: ".feh-exper-3-area",
              start: "top 70%",
              end: "bottom bottom",
              toggleClass: "active",
              once: true,
            },
        });
        gsap.to(".feh-need-3-area", {
			scrollTrigger: {
			  trigger: ".feh-need-3-area",
			  start: "top 70%",
			  end: "bottom bottom",
			  toggleClass: "active",
			  once: true,
			},
		});

        const txaaddclass = gsap.utils.toArray('.ftc-add-class');
	txaaddclass.forEach(img => {
		gsap.to(img, {
			scrollTrigger: {
				trigger: img,
				scrub: 1,
				start: "top 95%",
				toggleClass: "active",
				toggleActions: "play reverse play reverse",
				markers: false
			}
		});
	});
	}
	
	$(window).on('elementor/frontend/init', function() {
	
		if (elementorFrontend.isEditMode()) {
			
			elementorFrontend.hooks.addAction('frontend/element_ready/widget', function() {
				content_ready_scripts();
			});
	
		} else {
			elementorFrontend.hooks.addAction('frontend/element_ready/widget', function() {
				content_ready_scripts();
			});
		}
	
	});

	
	$(window).on('elementor/frontend/init', function () {
		elementorFrontend.hooks.addAction('frontend/element_ready/artisticx-hero-slider.default', heroSliderActive);
	});


})(jQuery);