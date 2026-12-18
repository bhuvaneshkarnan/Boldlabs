(function(window) {
  'use strict';

  var MY_TIMEZONES = {
    'Asia/Kuala_Lumpur': true,
    'Asia/Kuching': true
  };

  function getQueryOverride() {
    try {
      var params = new URLSearchParams(window.location.search || '');
      var country = (params.get('country') || '').trim().toUpperCase();
      if (country === 'MY' || country === 'IN') return country;
      var currency = (params.get('currency') || '').trim().toUpperCase();
      if (currency === 'MYR' || currency === 'RM') return 'MY';
      if (currency === 'INR') return 'IN';
    } catch (e) {}
    return '';
  }

  function guessTimezoneCountry() {
    try {
      var tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
      if (tz && MY_TIMEZONES[tz]) return 'MY';
    } catch (e) {}
    return 'IN';
  }

  var queryOverride = getQueryOverride();
  var initialCountry = queryOverride || guessTimezoneCountry();

  function detectCountry(onResolved) {
    if (typeof onResolved !== 'function') return;
    onResolved(initialCountry === 'MY', initialCountry);
    if (queryOverride || typeof fetch !== 'function') return;

    fetch('/api/geo', { cache: 'no-store' })
      .then(function(res) {
        if (!res.ok) return null;
        return res.json();
      })
      .then(function(data) {
        if (!data || !data.country) return;
        var edgeCountry = String(data.country).trim().toUpperCase();
        if (edgeCountry !== initialCountry) {
          initialCountry = edgeCountry;
          onResolved(edgeCountry === 'MY', edgeCountry);
        }
      })
      .catch(function() {});
  }

  window.BoldlabsGeo = {
    getInitialIsMY: function() { return initialCountry === 'MY'; },
    detectCountry: detectCountry
  };
})(window);
