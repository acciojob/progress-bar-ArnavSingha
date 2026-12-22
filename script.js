//your JS code here. If required.


const next = document.getElementById("next");
const prev = document.getElementById("prev");
const progress = document.getElementById("progress");
const circles = document.querySelectorAll(".circle");

let currentStep = 1;

function updateProgress() {
    circles.forEach((circle, index) => {
        circle.classList.toggle("active", index < currentStep);
    });

    progress.style.width = ((currentStep - 1) / (circles.length - 1)) * 100 + "%";

    prev.disabled = currentStep === 1;
    next.disabled = currentStep === circles.length;
}

next.addEventListener("click", () => {
    if (currentStep < circles.length) {
        currentStep++;
        updateProgress();
    }
});

prev.addEventListener("click", () => {
    if (currentStep > 1) {
        currentStep--;
        updateProgress();
    }
});

updateProgress();
