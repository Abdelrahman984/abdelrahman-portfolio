// Abdelrahman Alaa Fawzy — portfolio interactions ("Bold creative" design).
// Focus variants (?focus=sdet | ?focus=fullstack) swap the hero headline and
// reorder the project rows. Expandable case studies + skills marquee.

(function () {
  'use strict';

  var HEADLINES = {
    default: 'Software Engineer — <mark>Full-Stack Development</mark> &amp; Test Automation',
    fullstack: 'Full-Stack Software Engineer | <mark>ASP.NET Core, Go</mark> &amp; TypeScript',
    sdet: 'Software Engineer in Test (SDET) | <mark>Full-Stack .NET</mark> &amp; TypeScript'
  };

  var headlineEl = document.getElementById('heroHeadline');
  var kargotexBanner = document.getElementById('kargotexBannerBig');
  var cvSdetBtn = document.getElementById('cvSdetBtn');
  var cvFullstackBtn = document.getElementById('cvFullstackBtn');
  var grid = document.getElementById('projectGrid');
  var switchButtons = Array.prototype.slice.call(
    document.querySelectorAll('.focus-switch button[data-focus]')
  );

  function applyFocus(focus, updateUrl) {
    if (!Object.prototype.hasOwnProperty.call(HEADLINES, focus)) focus = 'default';

    headlineEl.innerHTML = HEADLINES[focus];

    if (kargotexBanner) {
      kargotexBanner.innerHTML = focus === 'sdet'
        ? 'Test suite + CI<br>in production.'
        : '5 portals.<br>1 platform.';
    }
    if (cvSdetBtn && cvFullstackBtn) {
      cvSdetBtn.classList.toggle('btn-solid', focus === 'sdet');
      cvSdetBtn.classList.toggle('btn-ghost', focus !== 'sdet');
      cvFullstackBtn.classList.toggle('btn-solid', focus === 'fullstack');
      cvFullstackBtn.classList.toggle('btn-ghost', focus !== 'fullstack');
    }

    var key = 'order' + focus.charAt(0).toUpperCase() + focus.slice(1);
    var rows = Array.prototype.slice.call(grid.querySelectorAll('.row'));
    rows.sort(function (a, b) {
      return Number(a.dataset[key]) - Number(b.dataset[key]);
    });
    rows.forEach(function (row, i) {
      grid.appendChild(row);
      var idx = row.querySelector('.idx');
      if (idx) idx.textContent = ('0' + (i + 1)).slice(-2);
    });

    switchButtons.forEach(function (btn) {
      btn.setAttribute('aria-pressed', String(btn.dataset.focus === focus));
    });

    if (updateUrl && window.history && history.replaceState) {
      var url = new URL(window.location.href);
      if (focus === 'default') url.searchParams.delete('focus');
      else url.searchParams.set('focus', focus);
      history.replaceState(null, '', url);
    }
  }

  switchButtons.forEach(function (btn) {
    btn.addEventListener('click', function () { applyFocus(btn.dataset.focus, true); });
  });

  var initialFocus = new URLSearchParams(window.location.search).get('focus');
  applyFocus(initialFocus || 'default', false);

  // Expandable case-study details (smooth height transition).
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('.details-toggle').forEach(function (toggle) {
    toggle.addEventListener('click', function () {
      var region = document.getElementById(toggle.getAttribute('aria-controls'));
      var expanded = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!expanded));
      if (reduceMotion) { region.hidden = expanded; return; }
      if (!expanded) {
        region.hidden = false;
        var target = region.scrollHeight;
        region.style.height = '0px';
        region.style.paddingTop = '0px';
        region.style.paddingBottom = '0px';
        region.style.opacity = '0';
        region.style.transform = 'translateY(-8px)';
        requestAnimationFrame(function () {
          requestAnimationFrame(function () {
            region.style.height = target + 'px';
            region.style.paddingTop = '';
            region.style.paddingBottom = '';
            region.style.opacity = '1';
            region.style.transform = 'translateY(0)';
          });
        });
        region.addEventListener('transitionend', function done(e) {
          if (e.propertyName !== 'height') return;
          region.style.height = '';
          region.removeEventListener('transitionend', done);
        });
      } else {
        region.style.height = region.scrollHeight + 'px';
        region.style.opacity = '1';
        requestAnimationFrame(function () {
          requestAnimationFrame(function () {
            region.style.height = '0px';
            region.style.paddingTop = '0px';
            region.style.paddingBottom = '0px';
            region.style.opacity = '0';
            region.style.transform = 'translateY(-8px)';
          });
        });
        region.addEventListener('transitionend', function done(e) {
          if (e.propertyName !== 'height') return;
          region.hidden = true;
          region.style.height = '';
          region.style.paddingTop = '';
          region.style.paddingBottom = '';
          region.style.opacity = '';
          region.style.transform = '';
          region.removeEventListener('transitionend', done);
        });
      }
    });
  });

  // Skills marquee (decorative; duplicated sequence for a seamless loop).
  var skills = [
    'Angular', 'TypeScript', 'ASP.NET Core', 'C#', 'Go', 'React',
    'Selenium', 'TestNG', 'Manual Testing', 'Jira', 'TestRail',
    'PostgreSQL', 'Docker', 'GitHub Actions'
  ];
  var seq = skills.map(function (s) {
    return '<span>' + s + '</span><b aria-hidden="true">✦</b>';
  }).join('');
  document.getElementById('marqueeTrack').innerHTML = seq + seq;

  document.getElementById('year').textContent = String(new Date().getFullYear());
})();
