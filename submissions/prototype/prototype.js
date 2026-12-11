// Prototype only: enforces three rules already in the backlog. No data is stored or sent.
(function () {
  "use strict";

  function block(link, canProceed) {
    link.addEventListener("click", function (event) {
      if (!canProceed()) {
        event.preventDefault();
      }
    });
  }

  function setDisabled(link, disabled) {
    link.classList.toggle("is-disabled", disabled);
    link.setAttribute("aria-disabled", disabled ? "true" : "false");
  }

  function message(link, text) {
    var note = document.createElement("div");
    note.className = "banner banner-error";
    note.setAttribute("role", "alert");
    note.hidden = true;
    note.textContent = text;
    link.closest(".actions").insertAdjacentElement("beforebegin", note);
    return note;
  }

  // PRO-01: the rep must tick every item of the existing identity check before account details open.
  var verifyLink = document.querySelector("[data-needs-all-ticked]");
  if (verifyLink) {
    var boxes = Array.prototype.slice.call(document.querySelectorAll(".check input[type=checkbox]"));
    var audit = document.querySelector(".audit");
    var verifyNote = message(verifyLink, "Tick every item of the identity check to continue, or choose \"Could not verify, or wrong person\".");
    var refreshVerify = function () {
      var ticked = boxes.filter(function (box) { return box.checked; }).length;
      var all = ticked === boxes.length;
      audit.textContent = audit.textContent.replace(/\d+ of \d+/, ticked + " of " + boxes.length);
      setDisabled(verifyLink, !all);
      verifyNote.hidden = all;
    };
    boxes.forEach(function (box) { box.addEventListener("change", refreshVerify); });
    block(verifyLink, function () { return boxes.every(function (box) { return box.checked; }); });
    refreshVerify();
  }

  // PRO-01: a promise needs an amount above £0 and a date of today or later.
  var promiseLink = document.querySelector("[data-validate-promise]");
  if (promiseLink) {
    var amount = document.getElementById("amount");
    var date = document.getElementById("pdate");
    var today = promiseLink.getAttribute("data-today");
    var validPromise = function () {
      var amountOk = parseFloat(amount.value) > 0;
      var dateOk = date.value !== "" && date.value >= today;
      amount.closest(".field").classList.toggle("error", !amountOk);
      date.closest(".field").classList.toggle("error", !dateOk);
      setDisabled(promiseLink, !(amountOk && dateOk));
      return amountOk && dateOk;
    };
    [amount, date].forEach(function (input) { input.addEventListener("input", validPromise); });
    block(promiseLink, validPromise);
    validPromise();
  }

  // RTE-01: a hand-off needs a reason code.
  var handoffLink = document.querySelector("[data-needs-reason]");
  if (handoffLink) {
    var reason = document.getElementById("reason");
    var validReason = function () {
      var ok = reason.value !== "";
      reason.closest(".field").classList.toggle("error", !ok);
      setDisabled(handoffLink, !ok);
      return ok;
    };
    reason.addEventListener("change", validReason);
    block(handoffLink, validReason);
    validReason();
  }
}());
