const title = "OBJECTIVE: Build a portfolio website for a data science student with Hero, Projects, Skills and Contact sections. Deploy";
const sections = ["Menu", "Contact"];
function markReady(node) {
  node.classList.add("ready");
}
function updateStatus(message) {
  const status = document.createElement("p");
  status.textContent = message;
  document.body.appendChild(status);
}
function initializePage() {
  const nodes = document.querySelectorAll(".feature");
  nodes.forEach(markReady);
  const button = document.createElement("button");
  button.textContent = "Explore " + title;
  button.addEventListener("click", function () {
    nodes.forEach(function (node) { node.classList.toggle("open"); });
  });
  document.body.appendChild(button);
  updateStatus("Ready: " + sections.join(", "));
}
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initializePage);
} else {
  initializePage();
}
