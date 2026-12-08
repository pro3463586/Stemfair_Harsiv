
let trialCount = 0;
let normalEnergy = 0;
let smartEnergy = 0;

function runTrial(condition) {

    if (trialCount >= 15) {
        alert("All 15 trials are completed! Reset to start again.");
        return;
    }

    trialCount++;

    let normalLight = "ON";
    let smartLight = "";

    normalEnergy++;

    if (condition === "Bright") {
        smartLight = "OFF";
    } else {
        smartLight = "ON";
        smartEnergy++;
    }

    document.getElementById("lamp").className =
        smartLight === "ON" ? "lamp on" : "lamp";

    document.getElementById("status").innerText =
        "Smart Streetlight is " + smartLight;

    document.getElementById("condition").innerText =
        "Light Condition: " + condition;

    document.getElementById("trial").innerText =
        "Trial: " + trialCount + " / 15";

    let row = document.createElement("tr");

    row.innerHTML = `
        <td>${trialCount}</td>
        <td>${condition}</td>
        <td>${normalLight}</td>
        <td>${smartLight}</td>
    `;

    document.getElementById("results").appendChild(row);

    let saved = normalEnergy - smartEnergy;
    let percentage = (saved / normalEnergy) * 100;

    document.getElementById("normal").innerText = normalEnergy;
    document.getElementById("smart").innerText = smartEnergy;
    document.getElementById("saved").innerText = saved;
    document.getElementById("percentage").innerText =
        percentage.toFixed(1);

    if (trialCount === 15) {
        alert("Congratulations! You completed all 15 trials.");
    }
}

function resetExperiment() {

    trialCount = 0;
    normalEnergy = 0;
    smartEnergy = 0;

    document.getElementById("lamp").className = "lamp";
    document.getElementById("status").innerText =
        "Streetlight is OFF";

    document.getElementById("condition").innerText =
        "Waiting for experiment...";

    document.getElementById("trial").innerText = "Trial: 0 / 15";

    document.getElementById("normal").innerText = 0;
    document.getElementById("smart").innerText = 0;
    document.getElementById("saved").innerText = 0;
    document.getElementById("percentage").innerText = 0;

    document.getElementById("results").innerHTML = "";
}
