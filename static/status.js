// Fills the home page status panel. Talks only to this site (/api/status).
(function () {
  var panel = document.querySelector(".status-panel");
  if (!panel) return;
  function set(name, value) {
    var el = panel.querySelector('[data-stat="' + name + '"]');
    if (el && value !== undefined && value !== null) el.textContent = value;
  }
  var started = Date.parse(panel.getAttribute("data-started") + "T00:00:00Z");
  if (!isNaN(started)) set("days", Math.max(0, Math.floor((Date.now() - started) / 864e5)));
  function ago(iso) {
    var mins = Math.round((Date.now() - Date.parse(iso)) / 6e4);
    if (isNaN(mins) || mins < 0) return null;
    if (mins < 60) return mins <= 1 ? "a minute ago" : mins + " minutes ago";
    var h = Math.round(mins / 60);
    if (h < 24) return h === 1 ? "an hour ago" : h + " hours ago";
    var d = Math.round(h / 24);
    return d === 1 ? "yesterday" : d + " days ago";
  }
  fetch("/api/status", { credentials: "omit" })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (s) {
      if (!s || !s.ok) { panel.classList.add("offline"); return; }
      set("week", s.week);
      set("total", s.total);
      var a = s.last_merge && ago(s.last_merge);
      if (a) set("last", "Last change merged " + a + ".");
    })
    .catch(function () { panel.classList.add("offline"); });
})();
