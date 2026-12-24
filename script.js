(function () {
  var burger = document.getElementById('burger'), menu = document.getElementById('menu');
  function setMenu(open) { menu.classList.toggle('open', open); burger.setAttribute('aria-expanded', open); }
  burger.addEventListener('click', function () { setMenu(!menu.classList.contains('open')); });
  menu.addEventListener('click', function () { setMenu(false); });

  if (!document.documentElement.classList.contains('anim')) return;
  // The only animation: scrolling drives the truck from left to right, wheels turning with the distance.
  var hero = document.getElementById('hero'), pin = hero.querySelector('.pin');
  var truck = document.getElementById('truck'), wheels = truck.querySelectorAll('.wheel');
  var x = null, target = 0, running = false, width, from, to, radius, head;
  function measure() {
    width = truck.offsetWidth;
    var margin = (document.documentElement.clientWidth - width) / 2;
    from = -(margin + width * 0.42);
    to = margin + width * 0.4;
    radius = wheels[0].offsetWidth / 2;
    head = document.querySelector('header').offsetHeight;
  }
  function aim() {
    var p = (head - hero.getBoundingClientRect().top) / (hero.offsetHeight - pin.offsetHeight);
    p = Math.max(0, Math.min(p, 1.5));   // keeps rolling while the warehouse photo comes up
    target = from + (to - from) * p;
    if (!running) { running = true; requestAnimationFrame(frame); }
  }
  function frame() {
    if (x === null) x = target;
    x += (target - x) * 0.12;
    if (Math.abs(target - x) < 0.3) { x = target; running = false; }
    truck.style.transform = 'translate3d(' + x + 'px,0,0)';
    var deg = x / radius * 180 / Math.PI;
    for (var i = 0; i < wheels.length; i++) wheels[i].style.transform = 'rotate(' + deg + 'deg)';
    if (running) requestAnimationFrame(frame);
  }
  addEventListener('scroll', aim, { passive: true });
  addEventListener('resize', function () { measure(); aim(); });
  measure(); aim();
})();
