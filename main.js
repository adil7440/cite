const ctx = document.getElementById('moodSleepChart').getContext('2d');

const labels = ['April 01', 'April 02', 'April 04', 'April 06', 'April 07', 'April 09', 'April 10', 'April 11', 'April 13', 'April 14', 'April 15'];
const moodData = [3, 4, 2, 3, 4, 5, 3, 4, 2, 3, 5];
const sleepData = [8, 7, 6, 7, 8, 9, 7, 8, 6, 7, 9];

const moodColors = {
    1: '#ff6384',
    2: '#ff9f40',
    3: '#ffcd56',
    4: '#4bc0c0',
    5: '#36a2eb'
};

const moodBackgroundColors = moodData.map(mood => moodColors[mood]);

const moodSleepChart = new Chart(ctx, {
    type: 'bar',
    data: {
        labels: labels,
        datasets: [
            {
                label: 'Mood',
                data: moodData,
                backgroundColor: moodBackgroundColors,
                borderColor: moodBackgroundColors,
                borderWidth: 1
            },
            {
                label: 'Sleep',
                data: sleepData,
                type: 'line',
                borderColor: '#9966ff',
                tension: 0.1
            }
        ]
    },
    options: {
        scales: {
            y: {
                beginAtZero: true,
                max: 10
            }
        },
        plugins: {
            legend: {
                display: true,
                position: 'bottom'
            }
        }
    }
});

const modal = document.getElementById("moodModal");
const btn = document.getElementById("logMoodBtn");
const span = document.getElementsByClassName("close")[0];

const continueBtn = document.getElementById("continueBtn");
const continueBtn2 = document.getElementById("continueBtn2");
const continueBtn3 = document.getElementById("continueBtn3");
const submitBtn = document.getElementById("submitBtn");

const question1 = document.getElementById("question1");
const question2 = document.getElementById("question2");
const question3 = document.getElementById("question3");
const question4 = document.getElementById("question4");

btn.onclick = function() {
  modal.style.display = "block";
}

span.onclick = function() {
  modal.style.display = "none";
}

window.onclick = function(event) {
  if (event.target == modal) {
    modal.style.display = "none";
  }
}

continueBtn.onclick = function() {
    question1.style.display = "none";
    question2.style.display = "block";
}

continueBtn2.onclick = function() {
    question2.style.display = "none";
    question3.style.display = "block";
}

continueBtn3.onclick = function() {
    question3.style.display = "none";
    question4.style.display = "block";
}

submitBtn.onclick = function() {
    modal.style.display = "none";
    
    // Reset questions to the first one for the next time
    question1.style.display = "block";
    question2.style.display = "none";
    question3.style.display = "none";
    question4.style.display = "none";
}
