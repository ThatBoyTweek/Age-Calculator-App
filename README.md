# Age Calculator App

![Design preview for the Age Calculator App](./preview.jpg)

A responsive Age Calculator App built with HTML, CSS, and JavaScript. Calculates a person's age in years, months, and days with comprehensive input validation and smooth animations.

## Overview

This is a solution to the [Age Calculator App challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/age-calculator-app-dF9DFFpj-Q). The project demonstrates modern web development practices including responsive design, form validation, and interactive user experience.

### The Challenge

Users should be able to:

- ✅ View an age in years, months, and days after submitting a valid date through the form
- ✅ Receive validation errors if:
  - Any field is empty when the form is submitted
  - The day number is not between 1-31
  - The month number is not between 1-12
  - The date is in the future
  - The date is invalid (e.g., 31/04/1991 - there are 30 days in April)
- ✅ View the optimal layout for the interface depending on their device's screen size
- ✅ See hover and focus states for all interactive elements on the page
- ✅ **Bonus**: See the age numbers animate to their final number when the form is submitted

## Features

- **Accurate Age Calculation**: Precisely calculates age in years, months, and days
- **Comprehensive Validation**: 
  - Required field validation
  - Date range validation (1-31 days, 1-12 months)
  - Future date prevention
  - Invalid date combinations (handles leap years, month-specific day limits)
- **Responsive Design**: Optimized for mobile (375px) and desktop (1440px) viewports
- **Interactive Elements**: Hover and focus states for all interactive components
- **Smooth Animations**: Numbers count up to final values with CSS animations
- **Accessibility**: Proper ARIA labels, keyboard navigation, and semantic HTML
- **Error Handling**: Real-time validation feedback with styled error messages

## Technologies Used

- **HTML5**: Semantic markup structure
- **CSS3**: 
  - CSS Custom Properties (CSS Variables)
  - Flexbox for layout
  - Media queries for responsive design
  - CSS animations and transitions
- **Vanilla JavaScript**: 
  - Form validation and submission handling
  - Date calculation algorithms
  - DOM manipulation and event handling
  - Animation controls

## Setup Instructions

1. **Clone or Download**: Download the project files to your local machine
2. **Open Project**: Navigate to the project directory
3. **Launch Application**: Open `index.html` in your web browser
4. **Test Functionality**: 
   - Enter a valid birth date (day, month, year)
   - Click the purple arrow button to calculate age
   - Try various validation scenarios (empty fields, future dates, invalid combinations)

### File Structure
```
├── index.html          # Main HTML structure
├── style.css           # CSS styles and responsive design
├── script.js           # JavaScript functionality
├── README.md           # Project documentation
├── assets/
│   ├── fonts/          # Poppins font files
│   └── images/         # Icons and favicon
├── design/             # Design reference images
└── preview.jpg         # Project preview image
```

## Screenshots

### Desktop Design
![Desktop Design](./design/desktop-design.jpg)

### Mobile Design  
![Mobile Design](./design/mobile-design.jpg)

### Error States
![Error States](./design/desktop-error-whole-form.jpg)

## Color Palette

- **Primary Colors**:
  - Purple: `hsl(259, 100%, 65%)`
  - Red: `hsl(0, 100%, 67%)`

- **Neutral Colors**:
  - White: `hsl(0, 100%, 100%)`
  - Light Grey: `hsl(0, 0%, 94%)`
  - Grey: `hsl(0, 0%, 86%)`
  - Smokey Grey: `hsl(0, 1%, 44%)`
  - Black: `hsl(0, 0%, 0%)`

## Typography

- **Font Family**: [Poppins](https://fonts.google.com/specimen/Poppins)
- **Font Weights**: 400 (Regular), 400i (Italic), 700 (Bold), 800i (Extra Bold Italic)
- **Font Sizes**: 32px (inputs), responsive scaling for mobile

## Key Features Implemented

### 1. Age Calculation Algorithm
```javascript
function calculateExactAge(birthDate, currentDate) {
    let years = currentDate.getFullYear() - birthDate.getFullYear();
    let months = currentDate.getMonth() - birthDate.getMonth();
    let days = currentDate.getDate() - birthDate.getDate();

    // Handle negative days and months with proper date arithmetic
    if (days < 0) {
        months--;
        const previousMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 0);
        days += previousMonth.getDate();
    }

    if (months < 0) {
        years--;
        months += 12;
    }

    return { years, months, days };
}
```

### 2. Comprehensive Input Validation
- Empty field detection
- Numeric range validation (1-31 days, 1-12 months)
- Future date prevention
- Invalid date combination checking (e.g., February 30th)
- Real-time validation feedback

### 3. Responsive Design
- Mobile-first approach
- Flexible grid system
- Adaptive typography scaling
- Touch-friendly button sizing

### 4. Smooth Animations
- Number counting animations
- Hover state transitions
- Focus indicator animations
- Error state transitions

## Browser Compatibility

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance Considerations

- Optimized CSS with efficient selectors
- Minimal JavaScript for fast execution
- Compressed assets for quick loading
- Semantic HTML for accessibility

## Acknowledgments

- **Frontend Mentor** for providing the design challenge and assets
- **Google Fonts** for the Poppins font family
- **CSS-Tricks** for responsive design best practices
- **MDN Web Docs** for comprehensive web development references

## Links

- [Frontend Mentor Challenge](https://www.frontendmentor.io/challenges/age-calculator-app-dF9DFFpj-Q)
- [Poppins Font](https://fonts.google.com/specimen/Poppins)

---

*Challenge by [Frontend Mentor](https://www.frontendmentor.io). Coded with ❤️ using modern web technologies.*
