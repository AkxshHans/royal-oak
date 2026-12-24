(function () {
  var burger = document.getElementById('burger'), menu = document.getElementById('menu');
  function setMenu(open) { menu.classList.toggle('open', open); burger.setAttribute('aria-expanded', open); }
  burger.addEventListener('click', function () { setMenu(!menu.classList.contains('open')); });
  menu.addEventListener('click', function () { setMenu(false); });

  if (!document.documentElement.classList.contains('anim')) return;
  // The only animation: the truck drives across on a loop (CSS). Match the wheel speed to the road speed.
  var truck = document.getElementById('truck');
  function wheels() {
    var distance = document.documentElement.clientWidth + truck.offsetWidth + 20;
    var circumference = Math.PI * truck.querySelector('.wheel').offsetWidth;
    truck.style.setProperty('--spin', (11 * circumference / distance).toFixed(3) + 's');
  }
  addEventListener('resize', wheels);
  wheels();
})();
