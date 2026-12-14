// 스크롤하면 글과 사진이 아래에서 떠오르는 움직임 (기존 artgee.kr의 효과).
// 움직임 줄이기 설정을 켠 방문자에게는 적용하지 않는다.
(function () {
  if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var SEL = [
    ".hero h1", ".hero .lead", ".hero .sub", ".hero .acts", ".hero .cap",
    ".pagehead h1", ".pagehead .lede",
    ".panel .word", ".panel .ko", ".panel .arrow",
    ".section .label", ".h2", ".h3", ".what", ".cue", ".proof .cell", ".three article", ".stats .cell",
    ".rows li", ".card", ".quote", ".spec", ".prose p", ".faq details", ".gallery > *", ".contact .big"
  ].join(",");
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add("rv-in"); io.unobserve(e.target); }
    });
  }, { rootMargin: "0px 0px -6% 0px", threshold: 0.06 });
  function run() {
    document.documentElement.classList.add("rv-on");
    document.querySelectorAll(SEL).forEach(function (el) {
      if (el.classList.contains("rv")) return;
      var i = Array.prototype.indexOf.call(el.parentNode.children, el);
      el.style.transitionDelay = Math.min(i, 6) * 70 + "ms";
      el.classList.add("rv");
      io.observe(el);
    });
  }
  run();
  // 페이지를 옮기거나 목록이 바뀌어 새 요소가 생기면 다시 적용한다.
  var t;
  new MutationObserver(function () { clearTimeout(t); t = setTimeout(run, 60); }).observe(document.body, { childList: true, subtree: true });
})();
