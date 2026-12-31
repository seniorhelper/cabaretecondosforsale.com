/* Lets a browser AI agent run the calculators on this page and read the answer (WebMCP). Lead forms are never sent this way. */
(function () {
  "use strict";
  document.querySelectorAll("form.calc[toolname]").forEach(function (f) {
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!e.agentInvoked || typeof e.respondWith !== "function") { return; }
      f.querySelectorAll("input,select").forEach(function (i) { i.dispatchEvent(new Event("input", { bubbles: true })); });
      var r = f.querySelector(".res");
      e.respondWith(Promise.resolve(r ? r.innerText : ""));
    });
  });
})();
