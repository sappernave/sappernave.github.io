let submitBtn = document.getElementById("submit-btn");
let resultsDisplay = document.getElementById("results");
submitBtn.addEventListener("click", function() {
    let score = 0;
    let q1Answer = document.querySelector('input[name="q1"]:checked');
    let q2Answer = document.querySelector('input[name="q2"]:checked');
    let q3Answer = document.querySelector('input[name="q3"]:checked');
    if (!q1Answer || !q2Answer || !q3Answer) {
        resultsDisplay.textContent = "Please answer all 3 questions before submitting!";
        return;
    }
    if (q1Answer.value === "c") {
        score = score + 1;
    }
    if (q2Answer.value === "a") {
        score = score + 1;
    }
    if (q3Answer.value === "c") {
        score = score + 1;
    }
    resultsDisplay.textContent = "You scored " + score + " out of 3!";
});
