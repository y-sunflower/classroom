window.MathJax = {
  tex: {
    inlineMath: [["\\(", "\\)"]],
    displayMath: [["\\[", "\\]"]],
    processEscapes: true,
    processEnvironments: true,
  },
  options: {
    ignoreHtmlClass: ".*|",
    processHtmlClass: "arithmatex",
  },
};

// The CDN handles the initial page; typeset new content after instant navigation.
let previousPath = window.location.pathname;
document$.subscribe(() => {
  if (window.location.pathname === previousPath) return;
  previousPath = window.location.pathname;
  const math = window.MathJax;
  if (!math.typesetPromise || !math.startup?.promise) return;
  math.startup.promise = math.startup.promise.then(() => {
    math.startup.output.clearCache();
    math.typesetClear();
    math.texReset();
    return math.typesetPromise();
  });
});
