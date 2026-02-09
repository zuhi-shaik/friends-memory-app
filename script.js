function generateCompliment() {
    let name = document.getElementById("friendName").value;

    if (name === "") {
        alert("Please enter a friend's name");
        return;
    }

    let compliments = [
        name + " is an amazing friend!",
        name + " always makes your day better!",
        "You are lucky to have " + name + " in your life!",
        name + " is kind, supportive and fun!",
        name + " makes every moment special!",
        "Friendship with " + name + " is priceless!"
    ];

    let random = Math.floor(Math.random() * compliments.length);
    document.getElementById("result").innerText = compliments[random];
}// Load saved memories when page opens
window.onload = function () {
    displayMemories();
};

function addMemory() {
    let name = document.getElementById("name").value;
    let memory = document.getElementById("memory").value;

    if (name === "" || memory === "") {
        alert("Please fill all fields");
        return;
    }

    let memories = JSON.parse(localStorage.getItem("memories")) || [];

    memories.push({ name: name, memory: memory });

    localStorage.setItem("memories", JSON.stringify(memories));

    document.getElementById("name").value = "";
    document.getElementById("memory").value = "";

    displayMemories();
}

function displayMemories() {
    let memoryList = document.getElementById("memoryList");
    memoryList.innerHTML = "";

    let memories = JSON.parse(localStorage.getItem("memories")) || [];

    memories.forEach(function (item) {
        let card = document.createElement("div");
        card.className = "card";
        card.innerHTML = `
            <h3>${item.name}</h3>
            <p>${item.memory}</p>
        `;
        memoryList.appendChild(card);
    });
}

