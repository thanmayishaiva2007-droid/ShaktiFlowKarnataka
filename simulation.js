function runSimulation() {

    const demandIncrease = Number(document.getElementById("demandIncrease").value);
    const availableBuses = Number(document.getElementById("availableBuses").value);
    const unavailableBuses = Number(document.getElementById("unavailableBuses").value);
    const capacity = Number(document.getElementById("routeCapacity").value);

    if (
        !Number.isFinite(demandIncrease) ||
        !Number.isFinite(availableBuses) ||
        !Number.isFinite(unavailableBuses) ||
        !Number.isFinite(capacity) ||
        demandIncrease < 0 ||
        demandIncrease > 200 ||
        availableBuses < 1 ||
        unavailableBuses < 0 ||
        unavailableBuses >= availableBuses ||
        capacity < 1
    ) {
        alert("Please enter valid values. Unavailable buses must be fewer than available buses.");
        return;
    }

    // Illustrative baseline demand assumption
    const baselineDemand = availableBuses * capacity * 0.7;

    const projectedDemand = Math.ceil(
        baselineDemand * (1 + demandIncrease / 100)
    );

    const remainingBuses = availableBuses - unavailableBuses;

    const recommendedBuses = Math.ceil(
        projectedDemand / capacity
    );

    const additionalBuses = Math.max(
        0,
        recommendedBuses - remainingBuses
    );

    document.getElementById("projectedDemand").textContent =
        projectedDemand.toLocaleString();

    document.getElementById("remainingBuses").textContent =
        remainingBuses;

    document.getElementById("recommendedBuses").textContent =
        recommendedBuses;

    let message = "";

    if (additionalBuses > 0) {
        message = `Projected demand may exceed the capacity of currently available buses. ShaktiFlow recommends arranging ${additionalBuses} additional buses, subject to fleet availability and operator approval.`;
    } else {
        message = "Currently available buses appear sufficient for the simulated demand. Continue monitoring passenger demand and route conditions.";
    }

    document.getElementById("simulationMessage").textContent = message;

    document.getElementById("simulationStatus").textContent =
        additionalBuses > 0
            ? "ADDITIONAL ALLOCATION REQUIRED"
            : "CURRENT CAPACITY SUFFICIENT";

    document.getElementById("simulationResult").style.display = "block";
}