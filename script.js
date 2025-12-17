let startTime = 0;
let elapsedTime = 0;
let timer = null;
let running = false;
let lapCount = 0;

function startPause() {
    const lapBtn = document.getElementById("lapBtn");

    if (!running) {
        startTime = Date.now() - elapsedTime;
        timer = setInterval(updateTime, 10);
        running = true;
        lapBtn.disabled = false;
        document.getElementById("startPause").textContent = "Pause";
    } else {
        clearInterval(timer);
        running = false;
        lapBtn.disabled = true;
        document.getElementById("startPause").textContent = "Start";
    }
}

function reset() {
    clearInterval(timer);
    elapsedTime = 0;
    running = false;
    lapCount = 0;

    document.getElementById("display").textContent = "00:00:00.000";
    document.getElementById("laps").innerHTML = "";
    document.getElementById("startPause").textContent = "Start";
    document.getElementById("lapBtn").disabled = true;
}

function lap() {
    lapCount++;
    const time = document.getElementById("display").textContent;
    const li = document.createElement("li");
    li.textContent = `Lap ${lapCount} — ${time}`;
    document.getElementById("laps").appendChild(li);
}

function updateTime() {
    elapsedTime = Date.now() - startTime;

    const ms = elapsedTime % 1000;
    const s = Math.floor(elapsedTime / 1000) % 60;
    const m = Math.floor(elapsedTime / 60000) % 60;
    const h = Math.floor(elapsedTime / 3600000);

    document.getElementById("display").textContent =
        `${String(h).padStart(2, '0')}:` +
        `${String(m).padStart(2, '0')}:` +
        `${String(s).padStart(2, '0')}.` +
        `${String(ms).padStart(3, '0')}`;
}

function toggleTheme() {
    document.body.classList.toggle("dark");
}
