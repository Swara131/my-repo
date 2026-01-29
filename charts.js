const empathy = localStorage.getItem("empathy") || 0;
document.getElementById("empathy").innerText = empathy;

new Chart(document.getElementById("chart"), {
  type: "bar",
  data: {
    labels: ["Knowledge", "Awareness", "Empathy", "Action"],
    datasets: [{
      data: [60, 40, empathy, 20]
    }]
  }
});
