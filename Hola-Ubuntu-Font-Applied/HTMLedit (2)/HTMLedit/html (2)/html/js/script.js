/* -----------------------------------------------------------------------------



File:           JS Core
Version:        1.0
Last change:    00/00/00 
-------------------------------------------------------------------------------- */
;(function($) {

	"use strict";
	const lenis = new Lenis({
		duration: .5
	})
	function raf(time) {
		lenis.raf(time)
		requestAnimationFrame(raf)
	}
	requestAnimationFrame(raf)
	/*
preloader
====start====
*/
	jQuery(window).on('load', function(){
		jQuery("#preloader").fadeOut(800);
	});
	

	

/*
Wow Animation
====Start====
*/
	if($('.wow').length){
		var wow = new WOW(
		{
			boxClass:     'wow',
			animateClass: 'animated',
			offset:       0,
			mobile:       true,
			live:         true
		}
		);
		wow.init();
	};
	$(window).on("load", function () {
		Splitting();
	});
	jQuery('.video_box').magnificPopup({
		disableOn: 200,
		type: 'iframe',
		mainClass: 'mfp-fade',
		removalDelay: 160,
		preloader: false,
		fixedContentPos: false,
	});
	/*
Background Image
====start====
*/
	$('[data-background]').each(function() {
		$(this).css('background-image', 'url('+ $(this).attr('data-background') + ')');
	});
	/*
BG Color
====start====
*/
	$("[data-bg-color]").each(function () {
		$(this).css("background-color", $(this).attr("data-bg-color"));
	});
	/*
Marquee
====start====
*/
	jQuery('.art-banner-bottom-scroller').marquee({
		gap: 20,
		speed: 80,
		delayBeforeStart: 0,
		direction: 'left',
		duplicated: true,
		pauseOnHover: true,
		startVisible:true,
	});
/*
ScrollUp
====start====
*/
	$(window).on("scroll", function() {
		if ($(this).scrollTop() > 200) {
			$('.scrollup').fadeIn();
		} else {
			$('.scrollup').fadeOut();
		}
	});
	$('.scrollup').on("click", function()  {
		$("html, body").animate({
			scrollTop: 0
		}, 800);
		return false;
	});
	/*
Header Area
====start====
*/
	$('.open_mobile_menu').on("click", function() {
		$('.mobile_menu_wrap').toggleClass("mobile_menu_on");
	});
	$('.open_mobile_menu').on('click', function () {
		$('body').toggleClass('mobile_menu_overlay_on');
	});
	jQuery(".mobile-main-navigation li.dropdown").append('<span class="dropdown-btn"><i class="far fa-angle-down"></i></span>'),
	jQuery(".mobile-main-navigation li .dropdown-btn").on("click", function () {
		jQuery(this).hasClass("active")
		? (jQuery(this).closest("ul").find(".dropdown-btn.active").toggleClass("active"), jQuery(this).closest("ul").find(".dropdown-menu.active").toggleClass("active").slideToggle())
		: (jQuery(this).closest("ul").find(".dropdown-btn.active").toggleClass("active"),
			jQuery(this).closest("ul").find(".dropdown-menu.active").toggleClass("active").slideToggle(),
			jQuery(this).toggleClass("active"),
			jQuery(this).parent().find("> .dropdown-menu").toggleClass("active"),
			jQuery(this).parent().find("> .dropdown-menu").slideToggle());
	});
	jQuery(window).on('scroll', function() {
		if (jQuery(window).scrollTop() > 250) {
			jQuery('.log-header-section').addClass('sticky-on')
		} else {
			jQuery('.log-header-section').removeClass('sticky-on')
		}
	});
	$(function(o){
		0 < o(".navSidebar-button").length &&
		o(".navSidebar-button").on("click", function (e) {
			e.preventDefault(), e.stopPropagation(), o(".info-group").addClass("isActive");
		}),
		0 < o(".close-side-widget").length &&
		o(".close-side-widget").on("click", function (e) {
			e.preventDefault(), o(".info-group").removeClass("isActive");
		}),
		o(".xs-sidebar-widget").on("click", function (e) {
			e.stopPropagation();
		})
	});
	
	$(".cart_close_btn, .body-overlay").on("click", function() {
		$(".cart_sidebar").removeClass("active"), $(".body-overlay").removeClass("active")
	}), $(".header-cart-btn").on("click", function() {
		$(".cart_sidebar").addClass("active"), $(".body-overlay").addClass("active")
	})


	// search-popup-start
	$('.search_btn_toggle').on('click', function() {
		$('.overlay, .search_box_active').addClass('active');
	});

	$('.overlay, .search_box_close').on('click', function() {
		$('.search_box_active').removeClass('active');
		$('.overlay').removeClass('active');
	});

	$(document).on('keydown', function(event) {
		if (event.key === 'Escape') {
			$('.search_box_active').removeClass('active');
			$('.overlay').removeClass('active');
		}
	});


	// offcanvas-start
	$('.offcanvas_toggle').on('click', function() {
		$('.overlay, .offcanvas_box_active').addClass('active');
	});

	$('.overlay, .offcanvas_box_close').on('click', function() {
		$('.offcanvas_box_active').removeClass('active');
		$('.overlay').removeClass('active');
	});

	$(document).on('keydown', function(event) {
		if (event.key === 'Escape') {
			$('.offcanvas_box_active').removeClass('active');
			$('.overlay').removeClass('active');
		}
	});


	// home-3 prdict image animation 
	var ardh9 = gsap.timeline({
		
		scrollTrigger: {
			animation: ardh9,
			trigger: '.art-predict-area-wrap',
			start: "top 10%",
			end: "bottom 0%",
			scrub: 2,
			pin: true,
			pinSpacing: true,
			markers: false
		}

	});
	
	ardh9
	.to( ".predict_item_1, .predict_text_1" , { opacity: 1, duration: 2 })
	.to(".predict_text_1", {opacity: 0.2, duration: 1})
	.to( ".predict_item_2, .predict_text_2" , { opacity: 1, duration: 2,})
	.to(".predict_text_2", {opacity: 0.2, duration: 1})
	.to( ".predict_item_3, .predict_text_3" , { opacity: 1, duration: 2,})
	.to(".predict_text_3", {opacity: 0.2, duration: 1})
	.to( ".predict_item_4, .predict_text_4" , { opacity: 1, duration: 2,})
	.to( ".predict_item_5" , { opacity: 1, duration: 2,})
	.to(".predict_text_1, .predict_text_2, .predict_text_3", {opacity: 1, duration: 2})
	.to( ".predict_item_6" , { opacity: 1, duration: 2,})



	// home-4 services-5 animation
	gsap.utils.toArray('.art_service_5_wrap').forEach((el, index) => { 
		let chyScl = gsap.timeline({
		  scrollTrigger: {
			trigger: ".art-service-section-5",
			scrub: 6,
			start: "top 20%",
			end: "bottom 20%",
			toggleActions: "play none none reverse",
			 markers: false
		  }
		})
		
		chyScl
		.set(el, {transformOrigin: 'top bottom'})
		.fromTo(el, { x: 0  }, { x: -1130 , duration: 30, immediateRender: false})
	  })


	//  home-4 service-4 
	  if(window.innerWidth> 991){
		if ($('.art-service-content-4').length > 0 ) {
			function initGoalsScroll(e) {
				let t = (e = e || document).querySelector(".art-service-content-4"),

				item_1 = t.querySelectorAll(".art_service_img_1");
				gsap.timeline({
					scrollTrigger: {
						trigger: t,
						start: "top 20%",
						toggleActions: "play none none reverse"
					}
				}).from(item_1, {
					x: 140,
					y: 200,
					ease: "back.out(2.5)",
					duration: 1,
					stagger: {
						each: .05,
						from: "end"
					},
				})

				let item_2 = t.querySelectorAll(".art_service_img_2");
				gsap.timeline({
					scrollTrigger: {
						trigger: t,
						start: "top 20%",
						toggleActions: "play none none reverse"
					}
				}).from(item_2, {
					x: -140,
					y: 200,
					ease: "back.out(2.5)",
					duration: 1,
					stagger: {
						each: .05,
						from: "end"
					},
				})

				let item_3 = t.querySelectorAll(".art_service_img_3");
				gsap.timeline({
					scrollTrigger: {
						trigger: t,
						start: "top 20%",
						toggleActions: "play none none reverse"
					}
				}).from(item_3, {
					x: 140,
					y: -200,
					ease: "back.out(2.5)",
					duration: 1,
					stagger: {
						each: .05,
						from: "end"
					},
				})

				let item_4 = t.querySelectorAll(".art_service_img_4");
				gsap.timeline({
					scrollTrigger: {
						trigger: t,
						start: "top 20%",
						toggleActions: "play none none reverse"
					}
				}).from(item_4, {
					x: -140,
					y: -200,
					ease: "back.out(2.5)",
					duration: 1,
					stagger: {
						each: .05,
						from: "end"
					},
				})

			}
			initGoalsScroll();
		};
	};


	// scroll img up_scale animation
	gsap.utils.toArray('.scroll_up_scalee_img').forEach((el) => { 
  let imgUpScroll = gsap.timeline({
    scrollTrigger: {
      trigger: ".scroll_up_section",
      scrub: 5,
      start: "top 80%",
      end: "top 10%",
      markers: false
    }
  });
  
  imgUpScroll
    .set(el, { transformOrigin: 'center center' })
    .fromTo(el, 
      { y: 400, scale: 0.1 },   // start lower
      { y: 0, scale: 1, duration: 2} // <--- increase `y` to 120 (or desired value)
    );
});




	// scroll img down_scale animation
	gsap.utils.toArray('.scroll_down_scale_img').forEach((el, index) => { 
		let imgUpScroll = gsap.timeline({
		  scrollTrigger: {
			trigger: ".scroll_down_section",
			scrub: 5,
			start: "top 250%",
			end: "bottom 40%",
			 markers: false
		  }
		})
		
		imgUpScroll
		.set(el, {transformOrigin: 'center center'})
		.fromTo(el, { y: -500, scale: 0.3  }, { y: 0, scale: 1, duration: 4,})
	  })


	// scroll img down_scale animation
	gsap.utils.toArray('.scroll_up_section_2').forEach((el, index) => { 
		let imgUpScroll = gsap.timeline({
		  scrollTrigger: {
			trigger: el,
			scrub: 5,
			start: "top 100%",
			end: "top 30%",
			 markers: false
		  }
		})
		
		imgUpScroll
		.set(el, {transformOrigin: 'center center'})
		.fromTo(el, { y: 400, scale: 0.3  }, { y: 0, scale: 1, duration: 4,})
	  })


	  // scroll img down_scale animation
	gsap.utils.toArray('.scroll_down_scale_img_2').forEach((el, index) => { 
		let imgUpScroll = gsap.timeline({
		  scrollTrigger: {
			trigger: el,
			scrub: 5,
			start: "top 20%",
			end: "top 40%",
			 markers: false
		  }
		})
		
		imgUpScroll
		.set(el, {transformOrigin: 'center center'})
		.fromTo(el, { y: -500, scale: 0.3  }, { y: 0, scale: 1, duration: 4,})
	  })

/*
Team Cursor Image
====start====
*/
	var mWrap = $(".art-team-item");
	mWrap.on("mouseover", function () {
		var mContent = $(this).find("#more_content");
		var mArea = $(this).find("#more_area");
		function parallaxIt(e, target, movement = 1) {
			var scrollTop = window.pageYOffset || document.documentElement.scrollTop;
			var boundingRect = mArea[0].getBoundingClientRect();
			var relX = e.pageX - boundingRect.left;
			var relY = e.pageY - boundingRect.top;
			gsap.to(mContent, {
				x: (relX - boundingRect.width / 2) * movement,
				y: (relY - boundingRect.height / 2 - scrollTop) * movement,
				ease: "power1",
				duration: 0.6
			});
		}
		function callParallax(e) {
			parallaxIt(e, mWrap);
		}
		mArea.mousemove(function (e) {
			callParallax(e);
		});
		mArea.mouseleave(function (e) {
			gsap.to(mContent, {
				scale: 1,
				x: 0,
				y: 0,
				ease: "power1",
				duration: 0.6
			});
		});
	});

	/*
Counter Title
====start====
*/
	if(window.innerWidth> 1440){
		gsap.utils.toArray(".art-counter-title").forEach(function(container) {
			let image = container.querySelector(".counter-title");

			let tl = gsap.timeline({
				scrollTrigger: {
					trigger: container,
					scrub: true,
					pin: false,
					start: 'top 100%',
					end: "bottom center",
				},
				defaults: {
					ease: "linear",
					duration: 2
				}
			}); 
			tl.from(image, {
				yPercent: -460,
				ease: "none",
			}).to(image, {
				yPercent: 10,
				fontWeight: 400,
				fontSize: 50,
				lineHeight: '50px',
				maxWidth: 500,
				ease: "none",
			}); 
		});
	};
		/*
Project Item
====start====
*/
	if(window.innerWidth> 1440){
		let tl = gsap.timeline();
		let otherSections = document.querySelectorAll('.art-project-card')

		otherSections.forEach((section) => {

			gsap.set(otherSections, {
				scale: 1
			});

			tl.to(section, {
				scale: .8,
				scrollTrigger: {
					trigger: section,
					pin: section,
					scrub: 2,
					start: 'top 0%',
					end: "bottom 60%",
					ease: "none",
					endTrigger: '.art-project-section',
					pinSpacing: false,
					markers: false,
				},
			})
		});
	};
			/*
Sponsor Slider
====start====
*/
	if ($('.art-sponsor-slider').length > 0 ) {
		var slider = new Swiper('.art-sponsor-slider', {
			spaceBetween: 60,
			slidesPerView: 5,
			roundLengths: true,
			loop: true,
			loopAdditionalSlides: 30,
			navigation: {
				nextEl: ".art-sponsor-next",
				prevEl: ".art-sponsor-prev",
			},
			autoplay: {
				enabled: true,
				delay: 6000
			},
			speed: 400,
			breakpoints: {
				'1600': {
					slidesPerView: 5,
				},
				'1200': {
					slidesPerView: 4,
					spaceBetween: 40,
				},
				'992': {
					slidesPerView: 3,
					spaceBetween: 20,
				},
				'768': {
					slidesPerView: 3,
					spaceBetween: 20,
				},
				'576': {
					slidesPerView: 1,
					spaceBetween: 20,
				},
				'0': {
					slidesPerView: 1,
				},
			},
		});
	};
/*
Goal Card
====start====
*/
	if(window.innerWidth> 991){
		if ($('.art-what-do-item-wrap').length > 0 ) {
			function initGoalsScroll(e) {
				let t = (e = e || document).querySelector(".art-what-do-item-wrap"),
				item_1 = t.querySelectorAll(".art-what-do-item-1");
				gsap.timeline({
					scrollTrigger: {
						trigger: t,
						start: "top 60%",
						toggleActions: "play none none reverse"
					}
				}).from(item_1, {
					y: 400,
					ease: "back.out(2.5)",
					duration: 1,
					stagger: {
						each: .05,
						from: "end"
					},
				})

				let item_2 = t.querySelectorAll(".art-what-do-item-2");
				gsap.timeline({
					scrollTrigger: {
						trigger: t,
						start: "top 60%",
						toggleActions: "play none none reverse"
					}
				}).from(item_2, {
					y: 310,
					x: -260,
					ease: "back.out(2.5)",
					duration: 1,
					stagger: {
						each: .05,
						from: "end"
					},
				})

				let item_3 = t.querySelectorAll(".art-what-do-item-3");
				gsap.timeline({
					scrollTrigger: {
						trigger: t,
						start: "top 60%",
						toggleActions: "play none none reverse"
					}
				}).from(item_3, {
					y: 10,
					x: -470,
					ease: "back.out(2.5)",
					duration: 1,
					stagger: {
						each: .05,
						from: "end"
					},
				})

				let item_4 = t.querySelectorAll(".art-what-do-item-4");
				gsap.timeline({
					scrollTrigger: {
						trigger: t,
						start: "top 50%",
						toggleActions: "play none none reverse"
					}
				}).from(item_4, {
					y: -190,
					x: -280,
					ease: "back.out(2.5)",
					duration: 1,
					stagger: {
						each: .05,
						from: "end"
					},
				})

				let item_5 = t.querySelectorAll(".art-what-do-item-5");
				gsap.timeline({
					scrollTrigger: {
						trigger: t,
						start: "top 40%",
						toggleActions: "play none none reverse"
					}
				}).from(item_5, {
					y: -435,
					x: -15,
					ease: "back.out(2.5)",
					duration: 1,
					stagger: {
						each: .05,
						from: "end"
					},
				})

				let item_6 = t.querySelectorAll(".art-what-do-item-8");
				gsap.timeline({
					scrollTrigger: {
						trigger: t,
						start: "top 50%",
						toggleActions: "play none none reverse"
					}
				}).from(item_6, {
					y: -220,
					x: 285,
					ease: "back.out(2.5)",
					duration: 1,
					stagger: {
						each: .05,
						from: "end"
					},
				})

				let item_7 = t.querySelectorAll(".art-what-do-item-7");
				gsap.timeline({
					scrollTrigger: {
						trigger: t,
						start: "top 60%",
						toggleActions: "play none none reverse"
					}
				}).from(item_7, {
					x: 450,
					ease: "back.out(2.5)",
					duration: 1,
					stagger: {
						each: .05,
						from: "end"
					},
				})

				let item_8 = t.querySelectorAll(".art-what-do-item-6");
				gsap.timeline({
					scrollTrigger: {
						trigger: t,
						start: "top 60%",
						toggleActions: "play none none reverse"
					}
				}).from(item_8, {
					x: 275,
					y: 375,
					ease: "back.out(2.5)",
					duration: 1,
					stagger: {
						each: .05,
						from: "end"
					},
				})
			}
			initGoalsScroll();
		};
	};
/*
FAQ Active
====start====
*/
	$(document).on('click', '.art-faq-item-area .accordion-item', function(){
		$(this).addClass('faq_active').siblings().removeClass('faq_active')
	});
	jQuery('.art-testimonial-scroll-1').marquee({
		gap: 0,
		speed: 50,
		delayBeforeStart: 0,
		direction: 'left',
		duplicated: true,
		pauseOnHover: true,
		startVisible:true,
	});
	jQuery('.art-testimonial-scroll-2').marquee({
		gap: 0,
		speed: 50,
		delayBeforeStart: 0,
		direction: 'right',
		duplicated: true,
		pauseOnHover: true,
		startVisible:true,
	});
	jQuery('.art-footer-text-scroll').marquee({
		gap: 0,
		speed: 50,
		delayBeforeStart: 0,
		direction: 'right',
		duplicated: true,
		pauseOnHover: true,
		startVisible:true,
	});
	gsap.utils.toArray('.art-scale').forEach((el, index) => { 
		let arspin = gsap.timeline({
			scrollTrigger: {
				trigger: el,
				scrub: 1,
				start: "top 100%",
				end: "bottom 100%",
				toggleActions: "play none none reverse",
				markers: false
			}
		})

		arspin
		.set(el, {transformOrigin: 'center center'})
		.fromTo(el, { scale: 0, }, { scale: 1,  duration: 5, immediateRender: false})
	});
	/*
Counter
====start====
*/
	$('.counter').counterUp({
		delay: 15,
		time: 1500,
	});
	jQuery('.art-marquee-1').marquee({
		gap: 0,
		speed: 80,
		delayBeforeStart: 0,
		direction: 'left',
		duplicated: true,
		pauseOnHover: true,
		startVisible:true,
	});
	if(window.innerWidth> 1440){
		let proSroll = gsap.timeline();
		let otherSections_2 = document.querySelectorAll('.art-item-card_2')
		otherSections_2.forEach((section, index) => {
			gsap.set(otherSections_2, {
				scale: 1 
			});
			proSroll.to(section, {
				scale: .6,
				scrollTrigger: {
					trigger: section,
					pin: section,
					scrub: 1,
					start: 'top 0%',
					end: "bottom 60%",
					ease: "none",
					endTrigger: '.art-project-content-3',
					pinSpacing: false,
					markers: false,
				},
			})
		});
	};
	if ($('.art-team-slider-3').length > 0 ) {
		var slider = new Swiper('.art-team-slider-3', {
			spaceBetween: 32,
			slidesPerView: 4,
			roundLengths: true,
			loop: true,
			loopAdditionalSlides: 30,
			autoplay: {
				enabled: true,
				delay: 6000
			},
			speed: 400,
			breakpoints: {
				'1600': {
					slidesPerView: 4,
				},
				'1200': {
					slidesPerView: 4,
				},
				'992': {
					slidesPerView: 2,
				},
				'768': {
					slidesPerView: 4,
				},
				'576': {
					slidesPerView: 2,
					spaceBetween: 50,
				},
				'0': {
					slidesPerView: 1,
				},
			},
		});
	};
	const split = new SplitText(".trx_text_shadow", { type: "lines" });
	split.lines.forEach((target) => {
		gsap.to(target, {
			backgroundPositionX: 0,
			ease: "none",
			scrollTrigger: {
				trigger: target,
				scrub: 1,
				start: 'top 85%',
				end: "bottom center"
			}
		});
	});
		/*
Light Animation
====start====
*/
	gsap.utils.toArray('.art-light-line .light-line span').forEach((el, index) => { 
		let arspin = gsap.timeline({
			scrollTrigger: {
				trigger: el,
				scrub: 1,
				start: "top 100%",
				end: "top 0%",
				toggleActions: "play none none reverse",
				markers: false
			}
		})

		arspin
		.set(el, {transformOrigin: 'center center'})
		.fromTo(el, { height: 0, opacity: 0}, { height: 240, duration: 2, opacity: 1, immediateRender: false})
	});
	gsap.utils.toArray('.art-light-line .art-light-dot .light-shadow-2').forEach((el, index) => { 
		let arspin = gsap.timeline({
			scrollTrigger: {
				trigger: el,
				scrub: 1,
				start: "top 100%",
				end: "top 0%",
				toggleActions: "play none none reverse",
				markers: false
			}
		})

		arspin
		.set(el, {transformOrigin: 'center center'})
		.fromTo(el, { scale: 0, y: 0}, { scale: 1, y: 240, duration: 2, immediateRender: false})
	});
	gsap.utils.toArray('.art-light-line .art-light-dot .light-shadow-1').forEach((el, index) => { 
		let arspin = gsap.timeline({
			scrollTrigger: {
				trigger: el,
				scrub: 1,
				start: "top 100%",
				end: "top 0%",
				toggleActions: "play none none reverse",
				markers: false
			}
		})

		arspin
		.set(el, {transformOrigin: 'center center'})
		.fromTo(el, { y: 0}, { y: 240, duration: 2, immediateRender: false})
	});


/*
Banner Circle
====start====
*/
	const h3tl = gsap.timeline();
	h3tl.from(".art-banner-circle svg path" , { y: -50, transformOrigin: "top", opacity: 0, stagger: -.05,	duration:1, ease: "ease", });
	var h3tl2 = gsap.timeline({

		scrollTrigger: {
			animation: h3tl2,
			trigger: '.art-banner-section-2',
			start: "top 0%",
			end: "bottom 50%",
			scrub: 1,
			toggleActions: "play reverse play reverse",
			markers: false
		}
	});
	h3tl2.to(".art-banner-circle svg path" , { y: 50, transformOrigin: "bottom", stagger: .08, opacity: 0,	duration:2.5, ease: "ease", });
/*
Circle Scroll
====start====
*/
	gsap.utils.toArray('.art-circle').forEach((el, index) => { 
		let arspin = gsap.timeline({
			scrollTrigger: {
				trigger: el,
				scrub: 1,
				start: "top 85%",
				end: "top 0%",
				toggleActions: "play none none reverse",
				markers: false
			}
		})

		arspin
		.set(el, {transformOrigin: 'center center'})
		.fromTo(el, { rotate: 0}, { rotate: 180, duration: 2, immediateRender: false})
	});
/*
Gallery  Slider
====start====
*/
	if ($('.art-gallery-slider').length > 0 ) {
		var slider = new Swiper('.art-gallery-slider', {
			spaceBetween: 12,
			slidesPerView: 3,
			loop: true,
			centeredSlides: true,
			autoplay: {
				enabled: true,
				delay: 6000
			},
			speed: 1000,
			breakpoints: {
				'1600': {
					slidesPerView: 3,
				},
				'1200': {
					slidesPerView: 3,
				},
				'992': {
					slidesPerView: 2,
				},
				'768': {
					slidesPerView: 1,
				},
				'576': {
					slidesPerView: 1,
				},
				'0': {
					slidesPerView: 2,
				},
			},
		});
	};
/*
Testimonial  Slider
====start====
*/
	if ($('.art-testimonial-slider').length > 0 ) {
		var slider = new Swiper('.art-testimonial-slider', {
			spaceBetween: 32,
			slidesPerView: 4,
			loop: true,
			centeredSlides: true,
			autoplay: {
				enabled: true,
				delay: 6000
			},
			speed: 1000,
			breakpoints: {
				'1600': {
					slidesPerView: 4,
				},
				'1200': {
					slidesPerView: 3,
				},
				'992': {
					slidesPerView: 2,
				},
				'768': {
					slidesPerView: 2,
				},
				'576': {
					slidesPerView: 2,
				},
				'0': {
					slidesPerView: 1,
				},
			},
		});
	};
/*
Drug Option
====start====
*/
	var mWrap = $(".art-drag-action");
	mWrap.on("mouseover", function () {
		var mContent = $(this).find("#more_content");
		var mArea = $(this).find("#more_area");

		function parallaxIt(e, target, movement = 1) {
			var scrollTop = window.pageYOffset || document.documentElement.scrollTop;
			var boundingRect = mArea[0].getBoundingClientRect();
			var relX = e.pageX - boundingRect.left;
			var relY = e.pageY - boundingRect.top;

			gsap.to(mContent, {
				x: (relX - boundingRect.width / 2) * movement,
				y: (relY - boundingRect.height / 2 - scrollTop) * movement,
				ease: "power1",
				duration: 0.6
			});
		}

		function callParallax(e) {
			parallaxIt(e, mWrap);
		}

		mArea.mousemove(function (e) {
			callParallax(e);
		});
		mArea.mouseleave(function (e) {
			gsap.to(mContent, {
				scale: 1,
				x: 0,
				y: 0,
				ease: "power1",
				duration: 0.6
			});
		});
	});
	/*
Team
====start====
*/
	if ($('.art-team-slider-3').length > 0 ) {
		var slider = new Swiper('.art-team-slider-3', {
			spaceBetween: 32,
			slidesPerView: 4,
			loop: true,
			// autoplay: {
			// 	enabled: true,
			// 	delay: 6000
			// },
			speed: 400,
			breakpoints: {
				'1600': {
					slidesPerView: 4,
				},
				'1200': {
					slidesPerView: 4,
				},
				'992': {
					slidesPerView: 2,
				},
				'768': {
					slidesPerView: 3,
				},
				'600': {
					slidesPerView: 3,
				},
				'576': {
					slidesPerView: 2,
				},
				'480': {
					slidesPerView: 2,
				},
				'0': {
					slidesPerView: 1,
				},
			},
		});
	};
	/*
Predict Slider
====start====
*/
		
	if ($('.art-service-details-slider').length > 0 ) {
		var slider = new Swiper('.art-service-details-slider', {
			spaceBetween: 32,
			slidesPerView: 3,
			roundLengths: true,
			loop: true,
			loopAdditionalSlides: 30,
			navigation: {
				nextEl: ".art-service-next",
				prevEl: ".art-service-prev",
			},
			autoplay: {
				enabled: true,
				delay: 6000
			},
			speed: 400,
			breakpoints: {
				'1600': {
					slidesPerView: 3,
				},
				'1200': {
					slidesPerView: 3,
					spaceBetween: 40,
				},
				'992': {
					slidesPerView: 2,
					spaceBetween: 20,
				},
				'768': {
					slidesPerView: 2,
					spaceBetween: 20,
				},
				'576': {
					slidesPerView: 1,
					spaceBetween: 20,
				},
				'0': {
					slidesPerView: 1,
				},
			},
		});
	};
	function serviceSliderSix($scope, $) {
			var slider = new Swiper('.art-service-slider-area-6', {
				spaceBetween: 50,
				slidesPerView: 5,
				loop: true,
				centeredSlides: true,
				autoplay: {
					enabled: true,
					delay: 6000
				},
				speed: 400,
				breakpoints: {
					'1600': {
						slidesPerView: 5,
					},
					'1200': {
						slidesPerView: 4,
						spaceBetween: 40,
					},
					'992': {
						slidesPerView: 3,
						spaceBetween: 20,
					},
					'991': {
						slidesPerView: 2,
						centeredSlides: false,
					},
					'768': {
						slidesPerView: 2,
						spaceBetween: 20,
						centeredSlides: false,
					},
					'576': {
						slidesPerView: 1,
						spaceBetween: 20,
						centeredSlides: false,
					},
					'0': {
						slidesPerView: 1,
						centeredSlides: false,
					},
				},
			});
	}
	
	if ($('.blog-item-img-slide').length > 0 ) {
		var blog_Slider = new Swiper(".blog-item-img-slide", {
			loop: true,
			slidesPerView: 1,
			centeredSlides: true,
			speed: 1000,
			navigation: {
				nextEl: ".log-blog-button-prev",
				prevEl: ".log-blog-button-next",
			},
		});
	}
		/*
MArquee
====start====
*/
	jQuery('.art-service-item-marquee').marquee({
		gap: 0,
		speed: 80,
		delayBeforeStart: 0,
		direction: 'right',
		duplicated: true,
		pauseOnHover: true,
		startVisible:true,
	});
	jQuery('.art-testimonial-scroller_1').marquee({
		gap: 0,
		speed: 50,
		delayBeforeStart: 0,
		direction: 'left',
		duplicated: true,
		pauseOnHover: true,
		startVisible:true,
	});
	jQuery('.art-testimonial-scroller_2').marquee({
		gap: 0,
		speed: 50,
		delayBeforeStart: 0,
		direction: 'right',
		duplicated: true,
		pauseOnHover: true,
		startVisible:true,
	});
	jQuery('.art-sponsor-marque').marquee({
		gap: 0,
		speed: 50,
		delayBeforeStart: 0,
		direction: 'right',
		duplicated: true,
		pauseOnHover: true,
		startVisible:true,
	});
	if ($(".progress-bar").length) {
		var $progress_bar = $('.progress-bar');
		$progress_bar.appear();
		$(document.body).on('appear', '.progress-bar', function() {
			var current_item = $(this);
			if (!current_item.hasClass('appeared')) {
				var percent = current_item.data('percent');
				current_item.css('width', percent + '%').addClass('appeared').parent().append('<span>' + percent + '%' + '</span>');
			}

		});
	};
		/*
						
GSAP
====start====
*/
	jQuery(window).on('load', function(){
		const boxes = gsap.utils.toArray('.txt_item_active_revrs');
		boxes.forEach(svg => {
			gsap.to(svg, {
				scrollTrigger: {
					trigger: svg,
					start: "top 70%",
					end: "bottom bottom",
					toggleClass: "active",
					toggleActions: "play play play reverse",
					once: true,
				}
			});
		});
	});
	jQuery(window).on('load',function(){
		var st = $(".art-tv-title .tv-title");
		if(st.length == 0) return;
		gsap.registerPlugin(SplitText);
		st.each(function(index, el) {
			el.split = new SplitText(el, { 
				type: "lines",
				linesClass: "split-line"
			});
			gsap.set(el, { perspective: 400 });
			if( $(el).hasClass('tv-title') ){
				gsap.set(el.split.lines, {
					opacity: 0,
					y: "100",
					ease: "circ.out",
					ease: "Back.easeOut",
				});
			}
			el.anim = gsap.to(el.split.lines, {
				scrollTrigger: {
					trigger: el,
					start: "top 90%",
				},
				x: "0",
				y: "0",
				rotateX: "0",
				color: 'inherit',
				webkitTextStroke: "0px white",
				scale: 1,
				opacity: 1,
				duration: 1, 
				stagger: 0.15,
				delay:0.2,
			});
		});
	});
	jQuery(window).on('load',function(){
		var st = $(".banner-text-title");
		if(st.length == 0) return;
		gsap.registerPlugin(SplitText);
		st.each(function(index, el) {
			el.split = new SplitText(el, { 
				type: "lines,words,chars",
				linesClass: "split-line"
			});
			gsap.set(el, { perspective: 400 });


			if( $(el).hasClass('banner_title') ){
				gsap.set(el.split.words, {
					y: "50",
					opacity: 0,
					ease: "circ.out",
					ease: "Back.easeOut",
				});
			}

			el.anim = gsap.to(el.split.words, {
				scrollTrigger: {
					trigger: el,
					start: "top 90%",
				},
				x: "0",
				y: "0",
				rotateX: "0",
				color: 'inherit',
				webkitTextStroke: "0px white",
				scale: 1,
				opacity: 1,
				duration: .5, 
				stagger: 0.2,
				delay:1,
			});
		});
	});
	let splitTextLines = gsap.utils.toArray(".art-text p");
	splitTextLines.forEach(splitTextLine => {
		const tl = gsap.timeline({
			scrollTrigger: {
				trigger: splitTextLine,
				start: 'top 90%',
				duration: 2,
				end: 'bottom 60%',
				scrub: false,
				markers: false,
				toggleActions: 'play none none none'
			}
		});

		const itemSplitted = new SplitText(splitTextLine, { type: "lines" });
		gsap.set(splitTextLine, { perspective: 400 });
		itemSplitted.split({ type: "lines" })
		tl.from(itemSplitted.lines, { duration: 1, delay: 0.5, opacity: 0, top: 20, force3D: true, transformOrigin: "top center -50", stagger: 0.1 });
	});
	var st = jQuery(".tx-split-text");
	if(st.length == 0) return;
	gsap.registerPlugin(SplitText);
	st.each(function(index, el) {
		el.split = new SplitText(el, { 
			type: "lines,words,chars",
			linesClass: "split-line"
		});
		gsap.set(el, { perspective: 1000 });
		if( jQuery(el).hasClass('split-in-right') ){
			gsap.set(el.split.words, {
				scale: 0,
				opacity: 0,
				y: 100,
				ease: "back.out(2)",
			});
		}
		el.anim = gsap.to(el.split.words, {
			scrollTrigger: {
				trigger: el,
				start: "top 90%",
			},
			x: "0",
			y: "0",
			rotateX: "0",
			rotation: 0,
			rotationX: "0",
			color: 'inherit',
			webkitTextStroke: "0px white",
			scale: 1,
			opacity: 1,
			yPercent: 0,
			duration: 0.6, 
			stagger: 0.03,
		});
	});
	jQuery(window).on('load',function(){
		var st = $(".art-footer-title");
		if(st.length == 0) return;
		gsap.registerPlugin(SplitText);
		st.each(function(index, el) {
			el.split = new SplitText(el, { 
				type: "lines,words,chars",
				linesClass: "split-line"
			});
			gsap.set(el, { perspective: 400 });


			if( $(el).hasClass('footer_title') ){
				gsap.set(el.split.words, {
					y: "50",
					opacity: 0,
					ease: "circ.out",
					ease: "Back.easeOut",
				});
			}

			el.anim = gsap.to(el.split.words, {
				scrollTrigger: {
					trigger: el,
					start: "top 90%",
				},
				x: "0",
				y: "0",
				rotateX: "0",
				color: 'inherit',
				webkitTextStroke: "0px white",
				scale: 1,
				opacity: 1,
				duration: 1, 
				stagger: 0.15,
				delay:.5,
			});
		});
	});
	gsap.utils.toArray(' .appear_top').forEach((el, index) => { 
		let tlcta = gsap.timeline({
			scrollTrigger: {
				trigger: el,
				scrub: 2,
				start: "top 90%",
				end: "top 70%",
				toggleActions: "play none none reverse",
				markers: false
			}
		})

		tlcta
		.set(el, {transformOrigin: 'center center'})
		.from(el, { opacity: 1,  y: "+=150"}, {opacity: 1, y: 0, duration: 1, immediateRender: false})
	});
	gsap.utils.toArray(' .appear_top_2').forEach((el, index) => { 
		let tlcta = gsap.timeline({
			scrollTrigger: {
				trigger: el,
				scrub: 2,
				start: "top 70%",
				end: "top 50%",
				toggleActions: "play none none reverse",
				markers: false
			}
		})

		tlcta
		.set(el, {transformOrigin: 'center center'})
		.from(el, { opacity: 1,  y: "+=150"}, {opacity: 1, y: 0, duration: 1, immediateRender: false})
	});
	gsap.utils.toArray(' .appear_bottom').forEach((el, index) => { 
		let tlcta = gsap.timeline({
			scrollTrigger: {
				trigger: el,
				scrub: 2,
				start: "top 90%",
				end: "top 70%",
				toggleActions: "play none none reverse",
				markers: false
			}
		})

		tlcta
		.set(el, {transformOrigin: 'center center'})
		.from(el, { opacity: 1,  y: "-=150"}, {opacity: 1, y: 0, duration: 1, immediateRender: false})
	});

	class WebglHover {
		constructor(set) {
			this.canvas = set.canvas
			this.webGLCurtain = new Curtains({
				container: this.canvas,
				watchScroll: false,
				pixelRatio: Math.min(1.5, window.devicePixelRatio)
			})
			this.planeElement = set.planeElement
			this.mouse = {
				x: 0,
				y: 0
			}
			this.params = {
				vertexShader: document.getElementById("vs").textContent,
				fragmentShader: document.getElementById("fs").textContent,
				widthSegments: 40,
				heightSegments: 40, 
				uniforms: {
					time: {
						name: "uTime",
						type: "1f",
						value: 0
					},
					mousepos: {
						name: "uMouse",
						type: "2f",
						value: [0, 0]
					},
					resolution: {
						name: "uReso",
						type: "2f",
						value: [innerWidth, innerHeight]
					},
					progress: {
						name: "uProgress",
						type: "1f",
						value: 0
					}
				}
			}
			this.initPlane()
		}

		initPlane() {
			this.plane = new Plane(this.webGLCurtain, this.planeElement, this.params)

			if (this.plane) {
				this.plane.onReady(() => {
					this.update()
					this.initEvent()
				})
			}
		}

		update() {
			this.plane.onRender(() => {
				this.plane.uniforms.time.value += 0.01

				this.plane.uniforms.resolution.value = [innerWidth, innerHeight]
			})
		}

		initEvent() {
			this.planeElement.addEventListener("mouseenter", () => {
				gsap.to(this.plane.uniforms.progress, .8, {
					value: 1
				})
			})

			this.planeElement.addEventListener("mouseout", () => {
				gsap.to(this.plane.uniforms.progress, .8, {
					value: 0
				})
			})
		}
	}
	document.querySelectorAll('.project_img').forEach(slide => {
		const canvas = slide.querySelector('.canvas')
		const planeElement = slide.querySelector('.hover_area')
		new WebglHover({
			canvas,
			planeElement
		})
	});
	$(window).on('elementor/frontend/init', function () {
		elementorFrontend.hooks.addAction('frontend/element_ready/art-services-carousel.default', serviceSliderSix);
	});

})(jQuery);





const chatbotToggle = document.getElementById("chatbotToggle");
const chatOptions  = document.getElementById("chatOptions");

chatbotToggle.addEventListener("click", () => {
  const open = chatOptions.classList.toggle("open");
  chatbotToggle.setAttribute("aria-expanded", open ? "true" : "false");

  // toggle + / × if you decide to show them
  const plus  = chatbotToggle.querySelector(".plus");
  const close = chatbotToggle.querySelector(".close");
  if (plus && close){
    plus.style.opacity  = open ? "0" : "1";
    close.style.opacity = open ? "1" : "0";
  }

  // stagger pills
  const items = chatOptions.querySelectorAll(".opt");
  items.forEach((el, i) => {
    el.style.transitionDelay = open ? `${i * 0.08}s` : `${(items.length - i) * 0.05}s`;
  });
});

// ===============================
// GSAP + ScrollTrigger Animation
// ===============================

// Make sure GSAP and ScrollTrigger are loaded first
gsap.registerPlugin(ScrollTrigger);

// Select all sections with class 'fold'
const sections = gsap.utils.toArray(".fold");

// Loop through each section and animate between them
sections.forEach((section, index) => {
  const nextSection = sections[index + 1];
  if (!nextSection) return; // skip last one

  // Create a timeline for each fold transition
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: section,
      start: "top top",
      end: "bottom top",
      scrub: 1.5,          // smooth scrolling
      pin: true,            // keeps section fixed while animating
      pinSpacing: false,    // removes spacing between pinned sections
      // markers: true,     // uncomment for debugging
    }
  });

  // Animate current section fading/scaling out
  tl.to(section, {
    opacity: 0,
    scale: 0.9,
    ease: "none",
  });

  // Animate next section fading/scaling in at the same time
  tl.fromTo(nextSection,
    { opacity: 0, scale: 1.1 },
    { opacity: 1, scale: 1, ease: "none" },
    "<" // starts at same time as previous
  );
});
