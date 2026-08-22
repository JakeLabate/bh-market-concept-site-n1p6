(function () {
  var open = [null, 540, 540, 540, 540, 540, 540]; // index 0 = Sunday
  var close = [960, 1200, 1200, 1200, 1200, 1200, 1200];
  open[0] = 540; close[0] = 960;

  var now = new Date();
  var day = now.getDay();
  var mins = now.getHours() * 60 + now.getMinutes();
  var isOpen = mins >= open[day] && mins < close[day];

  var el = document.getElementById('open-status');
  if (el) {
    el.hidden = false;
    el.innerHTML = '<span class="dot' + (isOpen ? '' : ' closed') + '"></span>' +
      (isOpen ? 'Open right now, by the posted hours.' : 'Closed right now, by the posted hours.');
  }

  // Highlight today's row in the hours table (rows are Mon..Sun)
  var rows = document.querySelectorAll('.hours tbody tr');
  var idx = day === 0 ? 6 : day - 1;
  if (rows[idx]) rows[idx].classList.add('today');
})();
