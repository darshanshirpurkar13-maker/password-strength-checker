const passwordInput = document.getElementById("password");

const toggleButton = document.getElementById("togglePassword");
const checkButton = document.getElementById("checkButton");
const clearButton = document.getElementById("clearButton");

const strengthText = document.getElementById("strengthText");
const strengthDot = document.getElementById("strengthDot");
const scoreText = document.getElementById("scoreText");

const meterBars = document.querySelectorAll(".meter-bar");

let passwordVisible = false;

// Password requirements
function getChecks(password) {
    return [
        password.length >= 8,
        /[A-Z]/.test(password),
        /[a-z]/.test(password),
        /[0-9]/.test(password),
        /[^A-Za-z0-9]/.test(password)
    ];
}

// Update requirement checklist
function updateChecklist(checks) {

    const ids = [
        "length",
        "uppercase",
        "lowercase",
        "number",
        "symbol"
    ];

    ids.forEach((id, index) => {

        const row = document.getElementById(id);
        const icon = row.querySelector(".requirement-icon");

        if (checks[index]) {
            row.classList.add("passed");
            icon.textContent = "✓";
        } else {
            row.classList.remove("passed");
            icon.textContent = "○";
        }
    });
}

// Update strength meter
function updateMeter(score) {

    let active = 0;

    if (score >= 1) active = 1;
    if (score >= 2) active = 2;
    if (score >= 3) active = 3;
    if (score === 5) active = 4;

    const colors = [
        "#EF3340",
        "#F59E0B",
        "#2878F0",
        "#2878F0"
    ];

    meterBars.forEach((bar, index) => {

        bar.style.background =
            index < active ? colors[index] : "#41414D";
    });
}

// Main password checking function
function checkPassword() {

    const password = passwordInput.value;

    if (!password) {

        strengthText.textContent = "Enter a password";
        strengthDot.style.color = "#EF3340";
        scoreText.textContent = "Security Score: 0/5";

        updateChecklist(getChecks(""));
        updateMeter(0);

        return;
    }

    const checks = getChecks(password);
    const score = checks.filter(Boolean).length;

    let strength;
    let color;

    if (score <= 2) {
        strength = "Weak";
        color = "#EF3340";
    } else if (score <= 4) {
        strength = "Medium";
        color = "#F59E0B";
    } else {
        strength = "Strong";
        color = "#22C55E";
    }

    strengthText.textContent = strength;
    strengthDot.style.color = color;

    scoreText.textContent =
        `Security Score: ${score}/5`;

    updateChecklist(checks);
    updateMeter(score);
}

// Show and hide password
toggleButton.addEventListener("click", () => {

    passwordVisible = !passwordVisible;

    passwordInput.type =
        passwordVisible ? "text" : "password";

    toggleButton.textContent =
        passwordVisible ? "◉" : "◎";

    toggleButton.setAttribute(
        "aria-label",
        passwordVisible ? "Hide password" : "Show password"
    );
});

// Check button
checkButton.addEventListener("click", checkPassword);

// Live checking while typing
passwordInput.addEventListener("input", checkPassword);

// Press Enter to check
passwordInput.addEventListener("keydown", (event) => {

    if (event.key === "Enter") {
        checkPassword();
    }
});

// Clear button
clearButton.addEventListener("click", () => {

    passwordInput.value = "";

    passwordInput.type = "password";
    passwordVisible = false;

    toggleButton.textContent = "◎";
    toggleButton.setAttribute("aria-label", "Show password");

    strengthText.textContent = "Not checked";
    strengthDot.style.color = "#B8B8C5";

    scoreText.textContent = "Security Score: --/5";

    updateChecklist(getChecks(""));
    updateMeter(0);

    passwordInput.focus();
});

// Initial application state
updateChecklist(getChecks(""));
updateMeter(0);