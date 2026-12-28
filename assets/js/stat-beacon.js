/* عدّاد زيارات موقع الشيخ البنا — مجهول الهوية، بدون كوكيز */
(function () {
  var EP = "https://ntfy.sh/bn7f3c9a-k2m9x4q";
  var K = "bn_visitor";
  function vid() {
    try {
      var v = localStorage.getItem(K);
      if (!v) {
        v = "v" + Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
        localStorage.setItem(K, v);
      }
      return v;
    } catch (e) { return ""; }
  }
  function route() {
    var h = (location.hash || "").replace(/^#/, "").split("/")[0].split("?")[0];
    return h || "home";
  }
  function send(p) {
    var v = vid();
    if (!v) return;
    var body = JSON.stringify({ p: p, v: v });
    try {
      if (navigator.sendBeacon) {
        navigator.sendBeacon(EP, new Blob([body], { type: "text/plain;charset=UTF-8" }));
      } else {
        fetch(EP, { method: "POST", body: body, mode: "cors", keepalive: true, headers: { "content-type": "text/plain;charset=UTF-8" } });
      }
    } catch (e) {}
  }
  var last = null, t = null;
  function fire() { var p = route(); if (p === last) return; last = p; send(p); }
  if (document.readyState === "complete") fire();
  else window.addEventListener("load", fire);
  window.addEventListener("hashchange", function () { clearTimeout(t); t = setTimeout(fire, 400); });
})();
