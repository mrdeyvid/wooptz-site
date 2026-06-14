(function () {
  var menuToggle = document.getElementById('menu-toggle');
  var sidebar = document.getElementById('docs-sidebar');
  var backdrop = document.getElementById('sidebar-backdrop');
  var searchInput = document.getElementById('docs-search');

  function setSidebar(open) {
    if (!sidebar) return;
    sidebar.classList.toggle('is-open', open);
    if (backdrop) backdrop.classList.toggle('is-visible', open);
    if (menuToggle) {
      menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    }
    document.body.style.overflow = open ? 'hidden' : '';
  }

  if (menuToggle && sidebar) {
    menuToggle.addEventListener('click', function () {
      setSidebar(!sidebar.classList.contains('is-open'));
    });
    if (backdrop) {
      backdrop.addEventListener('click', function () { setSidebar(false); });
    }
    sidebar.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        if (window.innerWidth < 1024) setSidebar(false);
      });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') setSidebar(false);
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth >= 1024) setSidebar(false);
    });
  }

  var path = window.location.pathname.replace(/\/index\.html$/, '/').replace(/\/$/, '');
  document.querySelectorAll('.nav-group a[data-nav]').forEach(function (link) {
    var href = link.getAttribute('href');
    if (!href) return;
    var linkPath = new URL(href, window.location.href).pathname.replace(/\/index\.html$/, '/').replace(/\/$/, '');
    if (path === linkPath || path.endsWith(linkPath)) {
      link.classList.add('is-active');
      link.setAttribute('aria-current', 'page');
    }
  });

  if (searchInput && sidebar) {
    searchInput.addEventListener('input', function () {
      var q = searchInput.value.trim().toLowerCase();
      sidebar.querySelectorAll('.nav-group a[data-nav]').forEach(function (link) {
        var text = link.textContent.toLowerCase();
        link.classList.toggle('is-hidden', q.length > 0 && text.indexOf(q) === -1);
      });
      sidebar.querySelectorAll('.nav-group').forEach(function (group) {
        var visible = group.querySelectorAll('a[data-nav]:not(.is-hidden)').length;
        group.style.display = visible === 0 && q.length > 0 ? 'none' : '';
      });
    });
  }
})();
