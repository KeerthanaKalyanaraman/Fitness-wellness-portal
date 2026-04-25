// Register
document.getElementById("registerForm")?.addEventListener("submit", async e => {
    e.preventDefault();

    await fetch("http://localhost:3000/register", {
        method: "POST",
        headers: {"Content-Type":"application/json"},
        body: JSON.stringify({
            name: name.value,
            email: regEmail.value,
            password: regPassword.value
        })
    });

    alert("Registered Successfully");
    window.location.href = "index.html";
});

// Login
document.getElementById("loginForm")?.addEventListener("submit", async e => {
    e.preventDefault();

    const res = await fetch("http://localhost:3000/login", {
        method: "POST",
        headers: {"Content-Type":"application/json"},
        body: JSON.stringify({
            email: email.value,
            password: password.value
        })
    });

    if (res.ok) window.location.href = "dashboard.html";
    else alert("Invalid Login");
});

// Save Health Data
document.getElementById("healthForm")?.addEventListener("submit", async e => {
    e.preventDefault();

    await fetch("http://localhost:3000/health", {
        method: "POST",
        headers: {"Content-Type":"application/json"},
        body: JSON.stringify({
            steps: steps.value,
            calories: calories.value,
            workout: workout.value
        })
    });

    loadData();
});

// Load Records
async function loadData() {
    const res = await fetch("http://localhost:3000/health");
    const data = await res.json();

    records.innerHTML = "";
    data.forEach(d => {
        records.innerHTML += `<li>${d.workout} - ${d.steps} steps</li>`;
    });
}

loadData();

// Logout
function logout() {
    fetch("http://localhost:3000/logout")
    .then(() => window.location.href = "index.html");
}
