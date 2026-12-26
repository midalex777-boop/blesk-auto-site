document.querySelectorAll("[data-legal]").forEach(function (element) {
  const value = window.LEGAL_DETAILS && window.LEGAL_DETAILS[element.dataset.legal];
  if (typeof value === "string" && value.trim()) {
    element.textContent = value;
    if (element.dataset.legal === "email" && !value.startsWith("[")) {
      const link = document.createElement("a");
      link.href = "mailto:" + value;
      link.textContent = value;
      element.replaceChildren(link);
    }
  }
});
if (window.LEGAL_DETAILS && Object.values(window.LEGAL_DETAILS).every(
  value => typeof value === "string" && value.trim() && !value.trim().startsWith("[")
)) document.querySelectorAll(".notice").forEach(element => element.remove());
