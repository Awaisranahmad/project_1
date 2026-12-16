// BMI calculator for Gym Pulse.
// Reads weight (kg) and height (cm), validates the inputs, then shows
// the BMI value, its WHO category and the healthy weight range for
// that height. Wired up as a form submit (no inline onclick), so the
// Calculate button and the Enter key both work.

function classifyBMI(bmi) {
    if (bmi < 18.5) return "Underweight";
    if (bmi < 25) return "Normal weight";
    if (bmi < 30) return "Overweight";
    return "Obese";
}

// Healthy weight range (kg) for a height in metres, using the same
// WHO cut-offs as classifyBMI: BMI 18.5 up to 24.9.
function healthyWeightRange(heightInMeters) {
    const square = heightInMeters * heightInMeters;
    return {
        min: 18.5 * square,
        max: 24.9 * square,
    };
}

function calculateBMI(event) {
    // The form has novalidate, so this handler is the only validation
    // and its messages below are what the user always sees.
    event.preventDefault();

    const weightInput = document.querySelector('#weight-input');
    const heightInput = document.querySelector('#height-input');
    const resultText = document.querySelector('.result');

    const weight = parseFloat(weightInput.value);
    const height = parseFloat(heightInput.value);

    // Validation: numbers only, inside sane human ranges.
    // (The old code only checked for empty strings, so a height of 0
    //  produced BMI Infinity and negative values gave a negative BMI.
    //  The weight check also used <= 0, so 0.5 kg slipped through even
    //  though the input's min and the error message both say 1 kg.)
    if (!Number.isFinite(weight) || !Number.isFinite(height)) {
        resultText.textContent = "Please enter both values!";
        resultText.style.color = "red";
        return;
    }
    if (weight < 1 || weight > 500) {
        resultText.textContent = "Weight must be between 1 and 500 kg.";
        resultText.style.color = "red";
        return;
    }
    if (height < 50 || height > 250) {
        resultText.textContent = "Height must be between 50 and 250 cm.";
        resultText.style.color = "red";
        return;
    }

    // Formula: BMI = kg / (m * m)
    const heightInMeters = height / 100;
    const bmi = weight / (heightInMeters * heightInMeters);
    const category = classifyBMI(bmi);
    const healthy = healthyWeightRange(heightInMeters);

    resultText.textContent =
        `Your BMI: ${bmi.toFixed(2)} (${category}). ` +
        `Healthy weight for your height: ` +
        `${healthy.min.toFixed(1)}–${healthy.max.toFixed(1)} kg.`;
    resultText.style.color = "var(--mocha)";
}

document.querySelector('#bmi-form').addEventListener('submit', calculateBMI);
