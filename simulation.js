function setVision(type) {
  alert("Vision mode: " + type);
}

function completeObjective() {
  alert("Objective completed!");
  let score = Number(localStorage.getItem("empathy") || 0);
  localStorage.setItem("empathy", score + 10);
}
