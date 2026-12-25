// Cookie-free visitor counts, sent straight to PostHog without its 120 KB library.
(function () {
  var KEY = 'phc_x4GNqYcN537iLmJCJXcZuCasups3pN7VL3CNb3Dr7PQ2';
  var HOST = 'https://us.i.posthog.com';
  var ua = navigator.userAgent;
  if (navigator.webdriver || /bot|crawl|spider|headless|lighthouse/i.test(ua)) return;

  function track(event, extra) {
    var ref = document.referrer;
    var props = {
      $cookieless_mode: true, // PostHog's servers count visitors with a daily hash; nothing is stored in the browser
      $process_person_profile: false,
      $raw_user_agent: ua,
      $host: location.host,
      $pathname: location.pathname,
      $current_url: location.href,
      $timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
      $referrer: ref || '$direct',
      $referring_domain: ref ? new URL(ref).host : '$direct',
      $device_type: /iPad|Tablet/i.test(ua) ? 'Tablet' : /Mobi|Android/i.test(ua) ? 'Mobile' : 'Desktop',
      $lib: 'web',
      title: document.title
    };
    new URLSearchParams(location.search).forEach(function (value, key) {
      if (/^utm_/.test(key)) props[key] = value;
    });
    for (var k in extra) props[k] = extra[k];
    navigator.sendBeacon(HOST + '/i/v0/e/', JSON.stringify({
      api_key: KEY,
      event: event,
      distinct_id: '$posthog_cookieless',
      properties: props,
      timestamp: new Date().toISOString()
    }));
  }

  // Count the page once it has finished loading, so it never slows it down.
  function pageview() { track('$pageview'); }
  if (document.readyState === 'complete') pageview();
  else window.addEventListener('load', pageview);

  // Project cards on the home page: count a flip, and a click through to the project.
  document.addEventListener('click', function (e) {
    var hit = e.target.closest('.pcard .pc-front, .pcard .pc-back a');
    if (!hit) return;
    var name = hit.closest('.pcard').querySelector('.pc-back strong').textContent;
    track(hit.matches('a') ? 'project opened' : 'project flipped', { project: name });
  });
})();
