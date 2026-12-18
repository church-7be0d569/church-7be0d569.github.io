/* متابعة مدارس الأحد للأهل: زرار «متابعة ابني» داخل قسم مدارس الأحد فقط */
(function () {
  var _sund = window.sund;
  if (typeof _sund !== "function") return;
  window.sund = function () {
    _sund.apply(this, arguments);
    try {
      var app = document.getElementById("app");
      if (!app || app.querySelector(".ss-follow-tile")) return;
      var h = app.querySelector("h2");
      var tile = '<button class="tile ss-follow-tile" onclick="location.href=\'sunday-school-follow.html\'"><b>متابعة ابني</b><span>حضور ودرس وآية حفظ ابنك — للأهل</span></button>';
      if (h) h.insertAdjacentHTML("afterend", tile);
      else app.insertAdjacentHTML("afterbegin", tile);
    } catch (e) {}
  };
})();
