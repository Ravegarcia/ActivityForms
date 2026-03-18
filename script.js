const form = document.getElementById("registrationForm");
const passwordInput = document.getElementById("password");
const confirmPasswordInput = document.getElementById("confirmPassword");
const nameInputs = document.querySelectorAll(".name-input");
const successBox = document.getElementById("successMessage");

// 1. AUTO FORMAT NAME
nameInputs.forEach(input => {
    input.addEventListener("input", (e) => {
        let val = e.target.value;
        val = val.replace(/[0-9]/g, ''); 
        e.target.value = val.toLowerCase().replace(/\b\w/g, char => char.toUpperCase());
    });
});

// 2. PASSWORD STRENGTH METER
passwordInput.addEventListener("input", () => {
    const val = passwordInput.value;
    const bar = document.getElementById("strengthBar");
    const text = document.getElementById("strengthText");
    let score = 0;

    if (val.length >= 8) score++;
    if (/[A-Z]/.test(val)) score++;
    if (/[0-9]/.test(val)) score++;
    if (/[@$!%*?&]/.test(val)) score++;

    const colors = ["#ff4d4d", "#ffa500", "#ffd700", "#2ecc71"];
    const labels = ["Weak", "Fair", "Good", "Strong"];

    bar.style.width = (score / 4) * 100 + "%";
    bar.style.backgroundColor = score > 0 ? colors[score - 1] : "#eee";
    text.textContent = score > 0 ? "Strength: " + labels[score - 1] : "";
    
    validatePasswordMatch();
});

confirmPasswordInput.addEventListener("input", validatePasswordMatch);

function validatePasswordMatch() {
    const errorDisplay = confirmPasswordInput.closest(".form-group").querySelector(".error");
    if (confirmPasswordInput.value === "") {
        errorDisplay.textContent = "";
    } else if (confirmPasswordInput.value !== passwordInput.value) {
        errorDisplay.textContent = "Passwords do not match";
    } else {
        errorDisplay.textContent = "";
    }
}

// 3. FORM VALIDATION & SUBMISSION
form.addEventListener("submit", function(e) {
    e.preventDefault();
    let isValid = true;

    const firstName = document.getElementById("firstName");
    const middleName = document.getElementById("middleName"); // Idinagdag natin ito
    const lastName = document.getElementById("lastName");
    const course = document.getElementById("course");
    const gender = document.getElementsByName("gender");
    const terms = document.getElementById("terms");

    // BAWAL ANG NUMBERS REGEX
    const nameRegex = /^[A-Za-z\sñÑ]+$/; 
    const passwordRegex = /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;

    document.querySelectorAll(".error").forEach(err => err.textContent = "");
    successBox.style.display = "none";

    // VALIDATION FOR NAMES (BAWAL NUMBERS)
    if (!nameRegex.test(firstName.value.trim())) { 
        showError(firstName, "Letters only (No numbers allowed)"); 
        isValid = false; 
    }
    
    // Middle name validation (Kung may nilagay ang user, dapat letters lang din)
    if (middleName.value.trim() !== "" && !nameRegex.test(middleName.value.trim())) {
        showError(middleName, "Letters only (No numbers allowed)");
        isValid = false;
    }

    if (!nameRegex.test(lastName.value.trim())) { 
        showError(lastName, "Letters only (No numbers allowed)"); 
        isValid = false; 
    }

    // OTHER VALIDATIONS
    if (course.value === "") { showError(course, "Select a course"); isValid = false; }
    
    if (!passwordRegex.test(passwordInput.value)) {
        showError(passwordInput, "Requires 8+ chars, 1 Upper, 1 Number, 1 Special");
        isValid = false;
    }

    if (confirmPasswordInput.value !== passwordInput.value) {
        showError(confirmPasswordInput, "Passwords do not match");
        isValid = false;
    }

    if (!Array.from(gender).some(g => g.checked)) {
        showError(gender[0].closest(".radio-group"), "Select gender");
        isValid = false;
    }

    if (!terms.checked) { showError(terms, "Required"); isValid = false; }

    if (isValid) {
        const userConfirmed = confirm("Are you sure you are going to submit?");
        if (userConfirmed) {
            successBox.style.display = "block";
            form.reset();
            document.getElementById("strengthBar").style.width = "0%";
            document.getElementById("strengthText").textContent = "";
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    }
});

function showError(input, message) {
    const group = input.closest(".form-group");
    const errorEl = group.querySelector(".error");
    if (errorEl) errorEl.textContent = message;
}
