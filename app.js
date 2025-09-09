// This app.js adds BMI calculation logic for a web page with inputs for weight and height
// To use, include <script src="app.js"></script> in your bmi.html file

document.addEventListener('DOMContentLoaded', function() {
	const weightInput = document.getElementById('weight');
	const heightInput = document.getElementById('height');
	const resultDiv = document.getElementById('result');
	const button = document.querySelector('button');

	button.addEventListener('click', function() {
		const weight = parseFloat(weightInput.value);
		const height = parseFloat(heightInput.value);
		if (isNaN(weight) || isNaN(height) || weight <= 0 || height <= 0) {
			resultDiv.textContent = 'Please enter valid positive numbers for weight and height.';
			return;
		}
		const bmi = weight / (height * height);
		let category = '';
		if (bmi < 18.5) category = 'Underweight';
		else if (bmi < 25) category = 'Normal weight';
		else if (bmi < 30) category = 'Overweight';
		else category = 'Obese';
		resultDiv.textContent = `Your BMI is ${bmi.toFixed(2)} (${category})`;
	});
});
