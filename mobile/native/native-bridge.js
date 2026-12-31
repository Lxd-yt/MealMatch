/* NutriQuest Android bridge — only copied into the app (mobile/www), never onto the website.
 *
 * Inside the APK the site runs in an Android WebView served from https://localhost. A WebView has
 * no tabs, so the ordering hand-offs (DoorDash, Instacart, Kroger, …) and every other external link
 * need to leave the app and open in the phone's browser. This script does that by sending those
 * navigations through window.location: Capacitor hands any URL that isn't the app's own origin to
 * Android's default browser, and the app stays on the page it was on.
 */
(function () {
  "use strict";
  var host = window.location.hostname;
  // Only active on the app's own local origin (the website is served from github.io).
  if (host !== "localhost" && host !== "127.0.0.1") return;
  if (window.top !== window) return;

  var nativeOpen = typeof window.open === "function" ? window.open.bind(window) : null;

  function isExternal(url) {
    try {
      var u = new URL(String(url), window.location.href);
      return (u.protocol === "https:" || u.protocol === "http:") && u.hostname !== host;
    } catch (e) {
      return false;
    }
  }

  // Leave the WebView for this URL. Capacitor's WebViewClient opens non-app http(s) URLs in the
  // system browser (default browser / the matching app via Android App Links) instead of loading
  // them in the app, so the current page keeps its state.
  function openExternally(url) {
    try {
      window.location.href = url;
    } catch (e) {}
  }

  // Stand-in for the blank popup that order.html opens inside the click and points at a URL once
  // it is known (Instacart list URL, Kroger fallback). Assigning location opens the real browser.
  function makeTab() {
    var target = "about:blank";
    var opened = false;
    var closed = false;
    function go(u) {
      u = String(u == null ? "" : u).trim();
      if (!u || u === "about:blank" || closed || opened) return;
      if (!isExternal(u)) {
        target = u;
        return;
      }
      opened = true;
      target = u;
      openExternally(u);
    }
    var loc = {
      get href() {
        return target;
      },
      set href(u) {
        go(u);
      },
      assign: function (u) {
        go(u);
      },
      replace: function (u) {
        go(u);
      },
      reload: function () {},
      toString: function () {
        return target;
      }
    };
    var tab = {
      opener: null,
      focus: function () {},
      blur: function () {},
      postMessage: function () {},
      close: function () {
        closed = true;
      }
    };
    Object.defineProperty(tab, "closed", {
      get: function () {
        return closed;
      },
      set: function (v) {
        closed = Boolean(v);
      }
    });
    Object.defineProperty(tab, "location", {
      get: function () {
        return loc;
      },
      set: function (v) {
        go(v && v.href ? v.href : v);
      }
    });
    return tab;
  }

  // window.open(url, "_blank", …) -> phone browser. Blank popups return a tab stand-in; anything
  // else (none currently) keeps the WebView's normal behaviour.
  window.open = function (url, name, features) {
    var u = url == null ? "" : String(url).trim();
    if (!u || u === "about:blank") return makeTab();
    if (isExternal(u)) {
      openExternally(u);
      return makeTab();
    }
    return nativeOpen ? nativeOpen(url, name, features) : null;
  };

  // <a target="_blank" href="https://…"> links (order hand-off panel "Open in … ↗" buttons,
  // restaurant website / menu links) would otherwise be swallowed by the WebView as a popup.
  document.addEventListener(
    "click",
    function (ev) {
      if (ev.defaultPrevented || ev.button !== 0 || ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey) return;
      var el = ev.target;
      while (el && el !== document && !(el.tagName === "A" && el.href)) el = el.parentNode;
      if (!el || el === document) return;
      if (el.target && el.target !== "_blank") return;
      if (el.hasAttribute("download")) return;
      if (isExternal(el.href)) {
        ev.preventDefault();
        openExternally(el.href);
      }
    },
    true
  );
})();
