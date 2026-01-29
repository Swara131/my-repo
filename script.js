function navigate(section) {
  alert(`Navigating to ${section.toUpperCase()} page`);
  // later you can do:
  // window.location.href = section + ".html";
}

function startTraining() {
  alert("Starting training simulation...");
}

function openAR() {
  alert("Opening AR Auditor...");
}

function selectDevice() {
  const device = prompt("Enter device (Desktop / Mobile / VR):");
  if (device) {
    alert(`Preview set to ${device}`);
  }
}
