/* CaseReview — decision controller.
   On submit: the decision is appended to the thread as a system entry, the
   header status flips to Decided, and the panel locks. Nothing is decided
   off-screen — the record shows who decided, what, and why. */
(function (global) {
  function CaseReview(root, { onDecide } = {}) {
    const form = root.querySelector("[data-decision]");
    const thread = root.querySelector("[data-thread]");
    const status = root.querySelector("[data-status]");
    const amountOut = root.querySelector("[data-amount-out]");
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const outcome = form.querySelector('input[name="outcome"]:checked');
      const amount = form.querySelector('[name="amount"]').value;
      const why = form.querySelector('[name="rationale"]').value.trim();
      if (!outcome || !why) {
        form.querySelector('[name="rationale"]').focus();
        return;
      }
      const label = outcome.closest("label").textContent.trim();
      const entry = document.createElement("div");
      entry.className = "msg system";
      entry.innerHTML = `<div class="who">Decision · Reviewer · just now</div>
        <p><b>${label}</b>${amount ? ` — settlement $${Number(amount).toLocaleString("en-US")}` : ""}. ${why}</p>`;
      thread.appendChild(entry);
      if (status) { status.textContent = "Decided"; status.classList.add("decided"); }
      if (amountOut && amount) amountOut.textContent = `$${Number(amount).toLocaleString("en-US")}`;
      form.querySelectorAll("input,textarea,button").forEach((el) => (el.disabled = true));
      if (onDecide) onDecide({ outcome: outcome.value, amount, rationale: why });
    });
  }
  global.CaseReview = { CaseReview };
})(window);
