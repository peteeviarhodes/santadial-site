// SantaDial page count (14 Dec 2026). Sends only: the page path, and where the
// visitor came from (?src= tag or the linking site's name). No cookie, no
// storage, no IP kept, no device id. Feeds the daily funnel numbers.
(function () {
  try {
    var q = new URLSearchParams(location.search);
    var src = q.get("src") || q.get("utm_source") || "";
    if (!src && document.referrer) {
      var h = new URL(document.referrer).hostname.replace(/^www\./, "");
      if (h && h !== location.hostname.replace(/^www\./, "")) src = h;
    }
    var body = JSON.stringify({ kind: "view", path: location.pathname, src: src || "direct" });
    var url = "https://nduzllvrvwgktbsonjie.supabase.co/functions/v1/site-event";
    if (navigator.sendBeacon) navigator.sendBeacon(url, body);
    else fetch(url, { method: "POST", body: body, keepalive: true });
  } catch (e) {}
})();
