/* عدّاد زيارات موقع الشيخ البنا — مجهول الهوية، بدون كوكيز */
(function () {
  var NS = "bn7f3c9a";
  var B = "https://abacus.jasoncameron.dev";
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
  function day() {
    var d = new Date();
    return d.getFullYear() + String(d.getMonth() + 1).padStart(2, "0") + String(d.getDate()).padStart(2, "0");
  }
  function route() {
    var h = (location.hash || "").replace(/^#/, "").split("/")[0].split("?")[0];
    return h || "home";
  }
  function hit(key) {
    try { fetch(B + "/hit/" + NS + "/" + key, { mode: "cors", cache: "no-store" }); } catch (e) {}
  }
  function hitOnce(key, cb) {
    try {
      fetch(B + "/hit/" + NS + "/" + key, { mode: "cors", cache: "no-store" })
        .then(function (r) { return r.json(); })
        .then(function (j) { if (j && j.value === 1 && cb) cb(); })
        .catch(function () {});
    } catch (e) {}
  }
  function send(p) {
    var v = vid();
    if (!v) return;
    var d = day();
    hit("v-" + p);
    hit("d-" + d);
    hitOnce("u-" + v, function () {
      hit("newvisitors");
      hit("dn-" + d);
    });
  }
  var last = null, t = null;
  function fire() { var p = route(); if (p === last) return; last = p; send(p); }
  if (document.readyState === "complete") fire();
  else window.addEventListener("load", fire);
  window.addEventListener("hashchange", function () { clearTimeout(t); t = setTimeout(fire, 400); });
})();
