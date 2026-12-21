/*
 * Holiday mode (task 057): the switch in the header, the snow and "reduce motion".
 *
 * The inline script of the header fragments (header.html, en/header.html) has already
 * chosen the mode and shown the right logo before the header was painted, and it
 * exposes window.LuklogHoliday:
 *   seasonOf(date) -> { key: "2026-27" | "off-2027", inSeason: true | false }
 *   isOn(), set(on) (applies and saves for the current season), refresh(),
 *   toggles (two buttons with one state: in the top bar for >= 768 px and next to
 *   the flag for < 768 px; only one is displayed at a time).
 * It then loads this file asynchronously. This file adds:
 *   - clicks on the switches;
 *   - the snow (js/snow.js, loaded only when the mode is on and motion is allowed);
 *   - "reduce motion": the logo stays festive, there is no snow and the switches'
 *     title says why; if "reduce motion" is turned off later, the snow starts;
 *   - other tabs, and pages restored from the back/forward cache, follow the
 *     saved choice.
 */
(function () {
  'use strict';

  var holiday = window.LuklogHoliday;
  if (!holiday || !holiday.toggles || holiday.wired) { return; }
  holiday.wired = true;

  var toggles = Array.prototype.slice.call(holiday.toggles);
  var script = document.currentScript;
  var snowSrc = script && script.src ? script.src.replace(/holiday\.js(?:[?#].*)?$/, 'snow.js') : '';
  var reduceQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  // Each switch keeps its own titles (from the markup of the page's language).
  var titles = toggles.map(function (toggle) {
    var title = toggle.getAttribute('title') || '';
    return { plain: title, reduced: toggle.getAttribute('data-reduced-title') || title };
  });
  var snowLoading = false;

  function motionReduced() {
    return !!(reduceQuery && reduceQuery.matches);
  }

  function snowWanted() {
    return holiday.isOn() && !motionReduced();
  }

  function loadSnow(callback) {
    if (window.LuklogSnow) { callback(); return; }
    if (snowLoading || !snowSrc) { return; }
    snowLoading = true;
    var tag = document.createElement('script');
    tag.src = snowSrc;
    tag.onload = function () { snowLoading = false; callback(); };
    tag.onerror = function () { snowLoading = false; };
    document.body.appendChild(tag);
  }

  function update() {
    var hint = holiday.isOn() && motionReduced();
    toggles.forEach(function (toggle, index) {
      toggle.setAttribute('title', hint ? titles[index].reduced : titles[index].plain);
    });
    if (snowWanted()) {
      // The state may change while snow.js is loading: check it again when it arrives.
      loadSnow(function () {
        if (snowWanted() && window.LuklogSnow) { window.LuklogSnow.start(); }
      });
    } else if (window.LuklogSnow) {
      window.LuklogSnow.stop();
    }
  }

  toggles.forEach(function (toggle) {
    toggle.addEventListener('click', function () {
      holiday.set(!holiday.isOn());
      update();
    });
  });

  // snow.js stops by itself when "reduce motion" is turned on; here the title changes
  // and the snow comes back when it is turned off.
  if (reduceQuery) {
    if (reduceQuery.addEventListener) {
      reduceQuery.addEventListener('change', update);
    } else if (reduceQuery.addListener) {
      reduceQuery.addListener(update);
    }
  }

  // The switch was used in another tab.
  window.addEventListener('storage', function (event) {
    if (event.key === null || event.key === holiday.STORAGE_KEY) {
      holiday.refresh();
      update();
    }
  });

  // Back to a page kept in the back/forward cache: the switch may have been used on another page.
  window.addEventListener('pageshow', function (event) {
    if (event.persisted) {
      holiday.refresh();
      update();
    }
  });

  update();
}());
