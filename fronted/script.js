document.getElementById("travelForm").addEventListener("submit", async function(e){
    e.preventDefault();

    const budget = document.getElementById("budget").value;
    const days = parseInt(document.getElementById("days").value);
    const interest = document.getElementById("interest").value;

    const res = await fetch("http://127.0.0.1:8000/plan", {
        method:"POST",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify({
            budget,
            days,
            interest
        })
    });

    const data = await res.json();

    document.getElementById("result").innerHTML = `
        <h2>✨ Your Travel Plan</h2>

        <div class="result-card">
            <h3>📅 Itinerary</h3>
            ${data.itinerary.map(i=>`<p>${i}</p>`).join("")}
        </div>

        <div class="result-card">
            <h3>💡 Tips</h3>
            ${data.tips.map(t=>`<p>${t}</p>`).join("")}
        </div>

        <div class="result-card">
            <h3>🌴 Hidden Gems</h3>
            ${data.hidden_gems.map(g=>`<p>${g}</p>`).join("")}
        </div>
    `;

    // AUTO SCROLL
    document.getElementById("result").scrollIntoView({
        behavior: "smooth"
    });
});

// TOGGLE CHAT
document.getElementById("chatToggle").onclick = () => {
    const box = document.getElementById("chatBox");
    box.style.display = box.style.display === "flex" ? "none" : "flex";
};

// Send ai generated message
async function sendMessage() {
    const input = document.getElementById("chatInput");
    const msg = input.value;
    if (!msg) return;

    addMessage("You", msg);

    const res = await fetch("http://127.0.0.1:8000/chat", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ message: msg })
    });

    const data = await res.json();

    addMessage("AI", data.content);

    input.value = "";
}

// Add notice to ui
function addMessage(sender, text) {
    const box = document.getElementById("chatMessages");
    box.innerHTML += `<p><b>${sender}:</b> ${text}</p>`;
    box.scrollTop = box.scrollHeight;
}