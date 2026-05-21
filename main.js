$(function () {

  if (window.lucide) lucide.createIcons();

  $('#menuBtn').on('click', function () {
    $('#mobileMenu').toggleClass('hidden');
  });
  $('#mobileMenu a').on('click', function () {
    $('#mobileMenu').addClass('hidden');
  });

  
  const onScroll = () => {
    if (window.scrollY > 40) $('#navbar').addClass('scrolled');
    else $('#navbar').removeClass('scrolled');
  };
  $(window).on('scroll', onScroll);
  onScroll();

  // Form
  $('#contactForm').on('submit', function (e) {
    e.preventDefault();
    $('#formMsg').removeClass('hidden');
    this.reset();
  });

  // GSAP
  gsap.registerPlugin(ScrollTrigger);

  // Hero intro
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
  tl.from('.hero-img', { scale: 1.25, duration: 1.6, ease: 'power2.out' }, 0)
    .from('.hero-eyebrow', { y: 30, opacity: 0, duration: 0.8 }, 0.3)
    .from('.hero-title', { y: 60, opacity: 0, duration: 1 }, 0.45)
    .from('.hero-sub', { y: 30, opacity: 0, duration: 0.8 }, 0.7)
    .from('.hero-cta > *', { y: 20, opacity: 0, duration: 0.6, stagger: 0.1 }, 0.9)
    .from('.hero-stats > div', { y: 20, opacity: 0, duration: 0.6, stagger: 0.08 }, 1.1);

  // Hero parallax
  gsap.to('.hero-img', {
    yPercent: 15,
    ease: 'none',
    scrollTrigger: { trigger: '#home', start: 'top top', end: 'bottom top', scrub: true }
  });


  gsap.utils.toArray('.reveal').forEach((el) => {
    gsap.to(el, {
      opacity: 1, y: 0, duration: 1, ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 85%' }
    });
  });


  $('[data-count]').each(function () {
    const el = this;
    const target = +$(el).data('count');
    ScrollTrigger.create({
      trigger: el, start: 'top 85%',
      onEnter: () => {
        gsap.to({ v: 0 }, {
          v: target, duration: 2, ease: 'power2.out',
          onUpdate: function () { el.innerText = Math.round(this.targets()[0].v); }
        });
      }
    });
  });
});
