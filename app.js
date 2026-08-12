const API_URL = "https://fedskillstest.coalitiontechnologies.workers.dev";

const username = "coalition";
const password = "skills-test";

async function getPatients() {

    try {

        const response = await fetch(API_URL, {

            method: "GET",

            headers: {
                Authorization:
                    "Basic " +
                    btoa(`${username}:${password}`)
            }

        });


        if (!response.ok) {
            throw new Error(
                `API failed: ${response.status}`
            );
        }


        const data = await response.json();

        console.log(data);


        const jessica = data.find(
            patient =>
                patient.name === "Jessica Taylor"
        );


        console.log(
            "Jessica Taylor:",
            jessica
        );


        if (jessica) {
            renderPatientProfile(jessica);
           renderVitals(jessica);
           renderBloodPressureChart(jessica);
           renderDiagnosticList(jessica);
            renderLabResults(jessica);
             renderPatientList(jessica);

        }


    } catch (error) {

        console.error(
            "Error:",
            error
        );

    }

}



function renderPatientProfile(patient) {

    document.getElementById(
        "patient-name"
    ).textContent =
        patient.name;


    document.getElementById(
        "profile-image"
    ).src =
        patient.profile_picture;


    document.getElementById(
        "dob"
    ).textContent =
        patient.date_of_birth;


    document.getElementById(
        "gender"
    ).textContent =
        patient.gender;


    document.getElementById(
        "phone"
    ).textContent =
        patient.phone_number;


    document.getElementById(
        "emergency-contact"
    ).textContent =
        patient.emergency_contact;


    document.getElementById(
        "insurance"
    ).textContent =
        patient.insurance_type;
}




function renderVitals(patient) {
    
    const latest = patient.diagnosis_history[0];
    
    // Respiratory Rate
    document.getElementById(
        "respiratory-rate"
    ).textContent =
    `${latest.respiratory_rate.value} bpm`;
    
    document.getElementById(
        "respiratory-level"
    ).textContent =
    latest.respiratory_rate.levels;
    
    
    // Temperature
    document.getElementById(
        "temperature"
    ).textContent =
    `${latest.temperature.value}°F`;
    
    document.getElementById(
        "temperature-level"
    ).textContent =
    latest.temperature.levels;
    
    
    // Heart Rate
    document.getElementById(
        "heart-rate"
    ).textContent =
    `${latest.heart_rate.value} bpm`;
    
    document.getElementById(
        "heart-rate-level"
    ).textContent =
    latest.heart_rate.levels;
    
    
    // Systolic
    document.getElementById(
        "systolic-value"
    ).textContent =
    latest.blood_pressure.systolic.value;
    
    document.getElementById(
        "systolic-level"
    ).textContent =
    latest.blood_pressure.systolic.levels;
    
    
    // Diastolic
    document.getElementById(
        "diastolic-value"
    ).textContent =
    latest.blood_pressure.diastolic.value;
    
    document.getElementById(
        "diastolic-level"
    ).textContent =
    latest.blood_pressure.diastolic.levels;
}

function renderBloodPressureChart(patient) {

    // Take latest 6 records
    // API returns newest first, so reverse them for chart display
    const history = patient.diagnosis_history
        .slice(0, 6)
        .reverse();

    const labels = history.map(item =>
        `${item.month.substring(0, 3)}, ${item.year}`
    );

    const systolicValues = history.map(item =>
        item.blood_pressure.systolic.value
    );

    const diastolicValues = history.map(item =>
        item.blood_pressure.diastolic.value
    );

    const canvas =
        document.getElementById("bloodPressureChart");

    new Chart(canvas, {

        type: "line",

        data: {

            labels: labels,

            datasets: [
                {
                    label: "Systolic",
                    data: systolicValues,

                    borderColor: "#E66FD2",
                    backgroundColor: "#E66FD2",

                    pointBackgroundColor: "#E66FD2",
                    pointBorderColor: "#E66FD2",

                    borderWidth: 2,
                    pointRadius: 5,
                    pointHoverRadius: 6,

                    tension: 0.4
                },

                {
                    label: "Diastolic",
                    data: diastolicValues,

                    borderColor: "#8C6FE6",
                    backgroundColor: "#8C6FE6",

                    pointBackgroundColor: "#8C6FE6",
                    pointBorderColor: "#8C6FE6",

                    borderWidth: 2,
                    pointRadius: 5,
                    pointHoverRadius: 6,

                    tension: 0.4
                }
            ]
        },

        options: {

            responsive: true,
            maintainAspectRatio: false,

            plugins: {
                legend: {
                    display: false
                }
            },

            scales: {

                x: {
                    grid: {
                        display: false
                    },

                    border: {
                        display: false
                    },

                    ticks: {
                        color: "#072635"
                    }
                },

                y: {

                    min: 60,
                    max: 180,

                    ticks: {
                        stepSize: 20,
                        color: "#072635"
                    },

                    grid: {
                        color: "#CBC8D4"
                    },

                    border: {
                        display: false
                    }
                }
            }
        }
    });
}


function renderDiagnosticList(patient) {

    const tableBody =
        document.getElementById("diagnostic-table");

    tableBody.innerHTML = "";

    patient.diagnostic_list.forEach(diagnosis => {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${diagnosis.name}</td>
            <td>${diagnosis.description}</td>
            <td>${diagnosis.status}</td>
        `;

        tableBody.appendChild(row);
    });
}
function renderLabResults(patient) {

    const container =
        document.getElementById("lab-results-list");

    container.innerHTML = "";


    patient.lab_results.forEach(result => {

        const item =
            document.createElement("div");


        item.className =
            "lab-result-item";


        item.innerHTML = `
            <span>
                ${result}
            </span>

            <button
                class="download-button"
                type="button"
                aria-label="Download ${result}"
            >
                <img
                    src="assets/download.svg"
                    alt=""
                >
            </button>
        `;


        container.appendChild(item);

    });
}

function renderPatientList(patient) {

    const container =
        document.getElementById("patients-list");

    container.innerHTML = "";

    const patientItem =
        document.createElement("div");

    patientItem.className =
        "patient-item active-patient";

    patientItem.innerHTML = `
        <img
            src="${patient.profile_picture}"
            alt="${patient.name}"
            class="patient-avatar"
        >

        <div class="patient-info">
            <strong>${patient.name}</strong>

            <span>
                ${patient.gender}, ${patient.age}
            </span>
        </div>

        <button
            class="patient-menu"
            aria-label="Patient menu"
        >
            •••
        </button>
    `;

    container.appendChild(patientItem);
}

getPatients();