// ==========================================
// SHAKTIFLOW
// AI BUS ARRIVAL AND DEMAND PREDICTION
// ==========================================


// ==========================================
// 1. SAMPLE BUS FLEET DATA
// ==========================================

// These are fictional prototype fleet IDs.
// Replace them with actual operator fleet IDs.

const busFleet = {

    "Mysuru-Bengaluru": [
        "SF-MYS-401-01",
        "SF-MYS-401-02",
        "SF-MYS-401-03",
        "SF-MYS-401-04",
        "SF-MYS-401-05"
    ],

    "Bengaluru-Mysuru": [
        "SF-BLR-401-01",
        "SF-BLR-401-02",
        "SF-BLR-401-03",
        "SF-BLR-401-04",
        "SF-BLR-401-05"
    ],

    "Mysuru-Mandya": [
        "SF-MYS-215-01",
        "SF-MYS-215-02",
        "SF-MYS-215-03",
        "SF-MYS-215-04"
    ],

    "Mandya-Mysuru": [
        "SF-MAN-215-01",
        "SF-MAN-215-02",
        "SF-MAN-215-03",
        "SF-MAN-215-04"
    ],

    "Bengaluru-Tumakuru": [
        "SF-BLR-500-01",
        "SF-BLR-500-02",
        "SF-BLR-500-03",
        "SF-BLR-500-04"
    ],

    "Tumakuru-Bengaluru": [
        "SF-TMK-500-01",
        "SF-TMK-500-02",
        "SF-TMK-500-03",
        "SF-TMK-500-04"
    ]

};


// ==========================================
// 2. DEFAULT FLEET
// ==========================================

const defaultFleet = [
    "SF-KA-001",
    "SF-KA-002",
    "SF-KA-003",
    "SF-KA-004",
    "SF-KA-005"
];


// ==========================================
// 3. DOM ELEMENTS
// ==========================================

const journeyForm = document.getElementById("journeyForm");

const travelDate = document.getElementById("travelDate");

const travelTime = document.getElementById("travelTime");


// ==========================================
// 4. DATE VALIDATION
// ==========================================

function getLocalDateString(date) {

    const year = date.getFullYear();

    const month = String(date.getMonth() + 1).padStart(2, "0");

    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;

}


const today = new Date();

const todayString = getLocalDateString(today);

travelDate.min = todayString;


// ==========================================
// 5. ROUTE DEMAND PROFILES
// ==========================================

// Illustrative route profiles.
// Replace with actual historical passenger data.

const routeProfiles = {

    "Mysuru-Bengaluru": {
        base: 45,
        morningPeak: 30,
        eveningPeak: 20
    },

    "Bengaluru-Mysuru": {
        base: 45,
        morningPeak: 20,
        eveningPeak: 30
    },

    "Mysuru-Mandya": {
        base: 30,
        morningPeak: 25,
        eveningPeak: 15
    },

    "Mandya-Mysuru": {
        base: 30,
        morningPeak: 15,
        eveningPeak: 25
    },

    "Bengaluru-Tumakuru": {
        base: 40,
        morningPeak: 30,
        eveningPeak: 20
    },

    "Tumakuru-Bengaluru": {
        base: 40,
        morningPeak: 20,
        eveningPeak: 30
    }

};


const defaultProfile = {
    base: 35,
    morningPeak: 20,
    eveningPeak: 15
};


// ==========================================
// 6. CALCULATE PASSENGER DEMAND
// ==========================================

function calculateDemand(from, to, date, hour, busIndex) {

    const routeKey = `${from}-${to}`;

    const profile = routeProfiles[routeKey] || defaultProfile;

    let demand = profile.base;


    // MORNING PEAK

    if (hour >= 7 && hour <= 10) {

        demand += profile.morningPeak;

    }


    // EVENING PEAK

    if (hour >= 17 && hour <= 20) {

        demand += profile.eveningPeak;

    }


    // MIDDAY

    if (hour >= 11 && hour <= 15) {

        demand -= 10;

    }


    // NIGHT

    if (hour >= 21 || hour < 6) {

        demand -= 15;

    }


    // WEEKEND

    const day = new Date(date + "T12:00:00").getDay();

    if (day === 0 || day === 6) {

        demand += 8;

    }


    // SIMULATED DIFFERENCES BETWEEN BUSES

    const busVariation = [0, 12, -8, 5, -5];

    demand += busVariation[busIndex % busVariation.length];


    // KEEP VALUE WITHIN VALID RANGE

    demand = Math.max(5, Math.min(95, demand));


    // ASSUMED VEHICLE CAPACITY

    const capacity = 60;

    const passengers = Math.round(capacity * demand / 100);

    const occupancy = Math.round(passengers / capacity * 100);


    return {

        demand,
        capacity,
        passengers,
        occupancy

    };

}


// ==========================================
// 7. CROWD CATEGORY
// ==========================================

function getCrowdLevel(occupancy) {

    if (occupancy >= 85) {
        return "High";
    }

    if (occupancy >= 60) {
        return "Moderate";
    }

    return "Low";

}


// ==========================================
// 8. FORMAT TIME
// ==========================================

function formatTime(totalMinutes) {

    const normalized = ((totalMinutes % 1440) + 1440) % 1440;

    const hours = Math.floor(normalized / 60);

    const minutes = normalized % 60;

    const period = hours >= 12 ? "PM" : "AM";

    const displayHour = hours % 12 || 12;

    return `${displayHour}:${String(minutes).padStart(2, "0")} ${period}`;

}


// ==========================================
// 9. GET ROUTE BUS FLEET
// ==========================================

function getBusFleet(from, to) {

    const routeKey = `${from}-${to}`;

    return busFleet[routeKey] || defaultFleet;

}


// ==========================================
// 10. GENERATE SCHEDULED BUSES
// ==========================================

function generateBuses(from, to, date, selectedTime) {

    const fleet = getBusFleet(from, to);

    const [hours, minutes] = selectedTime.split(":").map(Number);

    const selectedMinutes = hours * 60 + minutes;


    // Simulated timetable:
    // Buses scheduled near the requested time.

    const offsets = [-15, 0, 15, 30, 45];


    const buses = offsets.map((offset, index) => {

        const arrivalMinutes = selectedMinutes + offset;

        const departureHour = Math.floor(
            ((arrivalMinutes % 1440) + 1440) % 1440 / 60
        );

        const demand = calculateDemand(
            from,
            to,
            date,
            departureHour,
            index
        );


        return {

            busNumber: fleet[index % fleet.length],

            arrivalMinutes:
                ((arrivalMinutes % 1440) + 1440) % 1440,

            arrivalTime: formatTime(arrivalMinutes),

            occupancy: demand.occupancy,

            passengers: demand.passengers,

            capacity: demand.capacity,

            crowd: getCrowdLevel(demand.occupancy)

        };

    });


    return buses;

}


// ==========================================
// 11. FIND BEST BUS
// ==========================================

function findRecommendedBus(buses, preference) {

    if (preference === "less") {

        return [...buses].sort(
            (a, b) => a.occupancy - b.occupancy
        )[0];

    }


    if (preference === "early") {

        return [...buses].sort(
            (a, b) => a.arrivalMinutes - b.arrivalMinutes
        )[0];

    }


    // For the default preference, choose the bus
    // closest to the requested time with a reasonable
    // occupancy.

    return [...buses].sort((a, b) => {

        const scoreA =
            Math.abs(a.occupancy - 50) +
            Math.abs(a.arrivalMinutes - selectedRequestedMinutes());

        const scoreB =
            Math.abs(b.occupancy - 50) +
            Math.abs(b.arrivalMinutes - selectedRequestedMinutes());

        return scoreA - scoreB;

    })[0];

}


function selectedRequestedMinutes() {

    const [hour, minute] =
        travelTime.value.split(":").map(Number);

    return hour * 60 + minute;

}


// ==========================================
// 12. GENERATE RECOMMENDATION
// ==========================================

function generateRecommendation(bus) {

    if (bus.occupancy >= 85) {

        return `The selected journey may experience heavy crowding.
        ShaktiFlow recommends considering another scheduled bus
        with lower predicted occupancy.`;

    }


    if (bus.occupancy >= 60) {

        return `The recommended bus is expected to have moderate
        passenger demand. Consider arriving at the boarding point
        a little earlier.`;

    }


    return `This bus has the lowest estimated crowding risk among
    the available prototype options. It is a suitable choice
    based on the current demonstration prediction.`;

}


// ==========================================
// 13. DISPLAY RECOMMENDED BUS
// ==========================================

function displayRecommendedBus(bus) {

    document.getElementById("recommendedBusNumber").textContent =
        bus.busNumber;

    document.getElementById("recommendedArrival").textContent =
        bus.arrivalTime;

    document.getElementById("recommendedOccupancy").textContent =
        bus.occupancy + "%";

    document.getElementById("recommendedCrowd").textContent =
        bus.crowd;


    document.getElementById("recommendationText").textContent =
        generateRecommendation(bus);

}


// ==========================================
// 14. DISPLAY OTHER BUSES
// ==========================================

function displayBusList(buses, recommendedBus) {

    const container = document.getElementById("busList");

    container.innerHTML = "";


    buses.forEach(bus => {

        const isRecommended =
            bus.busNumber === recommendedBus.busNumber;


        const card = document.createElement("div");

        card.className = "bus-result-card";


        const busTitle = document.createElement("h4");

        busTitle.textContent = bus.busNumber;


        const arrival = document.createElement("p");

        arrival.textContent = "Scheduled at boarding point: " +
            bus.arrivalTime;


        const occupancy = document.createElement("p");

        occupancy.textContent =
            "Predicted occupancy: " + bus.occupancy + "%";


        const crowd = document.createElement("span");

        crowd.className = "bus-crowd";

        crowd.textContent = bus.crowd + " crowd";


        const status = document.createElement("span");

        status.className = "bus-status";

        status.textContent = isRecommended
            ? "RECOMMENDED"
            : "ALTERNATIVE";


        const details = document.createElement("p");

        details.textContent =
            `${bus.passengers} estimated passengers / ${bus.capacity} assumed capacity`;


        card.appendChild(busTitle);

        card.appendChild(arrival);

        card.appendChild(occupancy);

        card.appendChild(details);

        card.appendChild(crowd);

        card.appendChild(status);


        container.appendChild(card);

    });

}


// ==========================================
// 15. TIME DEMAND COMPARISON
// ==========================================

function displayTimeComparison(from, to, date, selectedTime) {

    const container =
        document.getElementById("timeComparison");

    container.innerHTML = "";


    const [hour, minute] =
        selectedTime.split(":").map(Number);

    const selectedMinutes = hour * 60 + minute;


    const offsets = [-60, -30, 0, 30, 60];


    offsets.forEach((offset, index) => {

        const totalMinutes = selectedMinutes + offset;

        const normalized =
            ((totalMinutes % 1440) + 1440) % 1440;

        const comparisonHour = Math.floor(normalized / 60);


        const demand = calculateDemand(
            from,
            to,
            date,
            comparisonHour,
            0
        );


        const card = document.createElement("div");

        card.className = "time-card";


        if (offset === 0) {

            card.classList.add("selected-time");

        }


        const label = document.createElement("span");

        label.className = "time-label";

        label.textContent = formatTime(totalMinutes);


        const value = document.createElement("strong");

        value.textContent = demand.occupancy + "%";


        const crowd = document.createElement("span");

        crowd.className = "time-crowd";

        crowd.textContent = getCrowdLevel(demand.occupancy);


        const bar = document.createElement("div");

        bar.className = "time-bar";


        const fill = document.createElement("div");

        fill.style.width = demand.occupancy + "%";


        bar.appendChild(fill);


        card.appendChild(label);

        card.appendChild(value);

        card.appendChild(crowd);

        card.appendChild(bar);


        container.appendChild(card);

    });

}


// ==========================================
// 16. DISPLAY COMPLETE PREDICTION
// ==========================================

function displayResults(from, to, date, time, preference) {

    const buses = generateBuses(
        from,
        to,
        date,
        time
    );


    const recommendedBus = findRecommendedBus(
        buses,
        preference
    );


    document.getElementById("emptyState").hidden = true;

    document.getElementById("resultContent").hidden = false;


    // ROUTE DETAILS

    document.getElementById("resultFrom").textContent = from;

    document.getElementById("resultTo").textContent = to;


    // DATE

    const formattedDate = new Date(date + "T12:00:00");

    document.getElementById("resultDate").textContent =
        formattedDate.toLocaleDateString("en-IN", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric"
        });


    // MAIN RECOMMENDATION

    displayRecommendedBus(recommendedBus);


    // OTHER BUSES

    displayBusList(buses, recommendedBus);


    // TIME COMPARISON

    displayTimeComparison(
        from,
        to,
        date,
        time
    );

}


// ==========================================
// 17. FORM SUBMISSION
// ==========================================

journeyForm.addEventListener("submit", function(event) {

    event.preventDefault();


    const from = document.getElementById("from").value;

    const to = document.getElementById("to").value;

    const date = travelDate.value;

    const time = travelTime.value;

    const preference =
        document.getElementById("preference").value;


    if (!from || !to || !date || !time) {

        alert("Please complete all journey details.");

        return;

    }


    if (from === to) {

        alert("Starting location and destination cannot be the same.");

        return;

    }


    if (date < todayString) {

        alert("Please select a future date or today.");

        return;

    }


    // PREVENT PAST DEPARTURE TIMES FOR TODAY

    if (date === todayString) {

        const selectedMinutes = selectedRequestedMinutes();

        const currentMinutes =
            today.getHours() * 60 + today.getMinutes();

        if (selectedMinutes < currentMinutes) {

            alert("Please select a future departure time.");

            return;

        }

    }


    displayResults(
        from,
        to,
        date,
        time,
        preference
    );


    if (window.innerWidth <= 850) {

        document.getElementById("predictionResult")
            .scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

    }

});