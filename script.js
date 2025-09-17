// Age Calculator JavaScript

document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('ageForm');
    const dayInput = document.getElementById('day');
    const monthInput = document.getElementById('month');
    const yearInput = document.getElementById('year');
    
    const dayError = document.getElementById('dayError');
    const monthError = document.getElementById('monthError');
    const yearError = document.getElementById('yearError');
    
    const yearsResult = document.getElementById('yearsResult');
    const monthsResult = document.getElementById('monthsResult');
    const daysResult = document.getElementById('daysResult');

    // Form submission handler
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        calculateAge();
    });

    // Input event listeners for real-time validation feedback
    dayInput.addEventListener('input', function() {
        clearError('day');
    });

    monthInput.addEventListener('input', function() {
        clearError('month');
    });

    yearInput.addEventListener('input', function() {
        clearError('year');
    });

    function calculateAge() {
        // Clear all previous errors
        clearAllErrors();

        const day = parseInt(dayInput.value);
        const month = parseInt(monthInput.value);
        const year = parseInt(yearInput.value);

        // Validate inputs
        if (!validateInputs(day, month, year)) {
            return;
        }

        // Create date objects
        const birthDate = new Date(year, month - 1, day);
        const today = new Date();

        // Calculate age
        const ageData = calculateExactAge(birthDate, today);

        // Display results with animation
        displayResults(ageData);
    }

    function validateInputs(day, month, year) {
        let isValid = true;

        // Check if fields are empty
        if (isNaN(day) || dayInput.value === '') {
            showError('day', 'This field is required');
            isValid = false;
        }

        if (isNaN(month) || monthInput.value === '') {
            showError('month', 'This field is required');
            isValid = false;
        }

        if (isNaN(year) || yearInput.value === '') {
            showError('year', 'This field is required');
            isValid = false;
        }

        // If any field is empty, don't proceed with further validation
        if (!isValid) {
            return false;
        }

        // Validate day range
        if (day < 1 || day > 31) {
            showError('day', 'Must be a valid day');
            isValid = false;
        }

        // Validate month range
        if (month < 1 || month > 12) {
            showError('month', 'Must be a valid month');
            isValid = false;
        }

        // Validate year (not in the future)
        const currentYear = new Date().getFullYear();
        if (year > currentYear) {
            showError('year', 'Must be in the past');
            isValid = false;
        }

        // If basic validation fails, don't proceed
        if (!isValid) {
            return false;
        }

        // Validate date combination
        if (!isValidDate(day, month, year)) {
            showError('day', 'Must be a valid date');
            isValid = false;
        }

        // Check if date is in the future
        const inputDate = new Date(year, month - 1, day);
        const today = new Date();
        
        if (inputDate > today) {
            showError('year', 'Must be in the past');
            isValid = false;
        }

        return isValid;
    }

    function isValidDate(day, month, year) {
        // Create a date object and check if it matches the input
        const date = new Date(year, month - 1, day);
        
        return date.getFullYear() === year &&
               date.getMonth() === month - 1 &&
               date.getDate() === day;
    }

    function calculateExactAge(birthDate, currentDate) {
        let years = currentDate.getFullYear() - birthDate.getFullYear();
        let months = currentDate.getMonth() - birthDate.getMonth();
        let days = currentDate.getDate() - birthDate.getDate();

        // Adjust for negative days
        if (days < 0) {
            months--;
            // Get days in the previous month
            const previousMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 0);
            days += previousMonth.getDate();
        }

        // Adjust for negative months
        if (months < 0) {
            years--;
            months += 12;
        }

        return { years, months, days };
    }

    function displayResults(ageData) {
        // Animate the numbers counting up
        animateNumber(yearsResult, ageData.years);
        animateNumber(monthsResult, ageData.months);
        animateNumber(daysResult, ageData.days);
    }

    function animateNumber(element, finalNumber) {
        element.classList.remove('animate');
        
        // Start from 0 and count up to the final number
        let currentNumber = 0;
        const increment = Math.max(1, Math.ceil(finalNumber / 30));
        const duration = 800; // Total animation duration in ms
        const stepTime = duration / (finalNumber / increment);

        element.textContent = currentNumber;

        const counter = setInterval(() => {
            currentNumber += increment;
            
            if (currentNumber >= finalNumber) {
                currentNumber = finalNumber;
                clearInterval(counter);
                element.classList.add('animate');
            }
            
            element.textContent = currentNumber;
        }, stepTime);
    }

    function showError(field, message) {
        const input = document.getElementById(field);
        const label = input.previousElementSibling;
        const error = document.getElementById(field + 'Error');

        input.classList.add('error');
        label.classList.add('error');
        error.textContent = message;
    }

    function clearError(field) {
        const input = document.getElementById(field);
        const label = input.previousElementSibling;
        const error = document.getElementById(field + 'Error');

        input.classList.remove('error');
        label.classList.remove('error');
        error.textContent = '';
    }

    function clearAllErrors() {
        ['day', 'month', 'year'].forEach(field => {
            clearError(field);
        });
    }

    // Helper function to get days in a specific month
    function getDaysInMonth(month, year) {
        return new Date(year, month, 0).getDate();
    }

    // Add keyboard navigation support
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' && 
            (e.target === dayInput || e.target === monthInput || e.target === yearInput)) {
            e.preventDefault();
            calculateAge();
        }
    });

    // Add input formatting (optional enhancement)
    yearInput.addEventListener('input', function(e) {
        // Limit year input to 4 digits
        if (e.target.value.length > 4) {
            e.target.value = e.target.value.slice(0, 4);
        }
    });

    dayInput.addEventListener('input', function(e) {
        // Limit day input to 2 digits
        if (e.target.value.length > 2) {
            e.target.value = e.target.value.slice(0, 2);
        }
    });

    monthInput.addEventListener('input', function(e) {
        // Limit month input to 2 digits
        if (e.target.value.length > 2) {
            e.target.value = e.target.value.slice(0, 2);
        }
    });
});