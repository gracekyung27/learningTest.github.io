document.addEventListener('DOMContentLoaded', function () {
  var printBtn = document.getElementById('printBtn');
  var links = document.querySelectorAll('a[href^="#"]');

  // Smooth scroll for local links
  links.forEach(function (a) {
    a.addEventListener('click', function (e) {
      var href = this.getAttribute('href');
      if (href && href.startsWith('#')) {
        var target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  });

  if (printBtn) printBtn.addEventListener('click', function () { window.print(); });

  // Simple reveal-on-scroll for sections
  var reveal = function () {
    var els = document.querySelectorAll('.content-section');
    var height = window.innerHeight;
    els.forEach(function (el) {
      var rect = el.getBoundingClientRect();
      if (rect.top < height - 80) el.style.opacity = 1;
      else el.style.opacity = 0.2;
    });
  };
  reveal();
  window.addEventListener('scroll', reveal);
  window.addEventListener('resize', reveal);
});

// Avatar modal behavior
document.addEventListener('DOMContentLoaded', function () {
  var avatarBtn = document.getElementById('avatarBtn');
  var modal = document.getElementById('imgModal');
  var modalClose = modal && modal.querySelector('.modal-close');

  function openModal(){
    if(!modal) return;
    modal.classList.add('show');
    modal.setAttribute('aria-hidden','false');
    document.body.style.overflow = 'hidden';
  }
  function closeModal(){
    if(!modal) return;
    modal.classList.remove('show');
    modal.setAttribute('aria-hidden','true');
    document.body.style.overflow = '';
  }

  if(avatarBtn) avatarBtn.addEventListener('click', openModal);
  if(modalClose) modalClose.addEventListener('click', closeModal);
  if(modal) modal.addEventListener('click', function(e){ if(e.target === modal) closeModal(); });
  document.addEventListener('keydown', function(e){ if(e.key === 'Escape') closeModal(); });
});

