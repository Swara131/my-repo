const chat = document.getElementById("chatbot");

chat.innerHTML = `
<div class="chat-header">AI Expert Guide</div>
<div id="messages"></div>
<input id="input" placeholder="Ask your guide..." />
`;

document.getElementById("input").addEventListener("keydown", async e => {
  if (e.key === "Enter") {
    const msg = e.target.value;
    e.target.value = "";
    addMsg("You", msg);

    const res = await fetch("http://localhost:3000/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: msg })
    });

    const data = await res.json();
    addMsg("AI", data.reply);
  }
});

function addMsg(sender, text) {
  document.getElementById("messages").innerHTML +=
    `<p><b>${sender}:</b> ${text}</p>`;
}
