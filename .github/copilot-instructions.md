# Copilot Instructions for Calculator Project

## Project Overview
This is a simple web-based Calculator application built with vanilla HTML, CSS, and JavaScript. The project follows a classic three-file structure with clear separation of concerns:
- **index.html**: DOM structure defining the calculator UI
- **script.js**: JavaScript logic for calculator operations (currently empty - needs implementation)
- **style.css**: Styling for the calculator interface (currently empty - needs implementation)

## Architecture & Structure

### DOM Structure (index.html)
- Single `.Calculator` container div with an input field (placeholder="0")
- Input field serves as the display for calculator operations and results
- Clean semantic structure ready for button elements to be added

### Code Organization
The calculator should follow this pattern:
1. **HTML**: Define UI with semantic class names (e.g., `.Calculator`, `.button-grid`, `.btn-number`, `.btn-operator`)
2. **CSS**: Style the calculator using flexbox/grid for responsive button layout
3. **JavaScript**: Implement calculator logic with event delegation on button clicks

## Development Workflow

### Key Implementation Areas
- **Display Management** (script.js): Update input field value as user interacts
- **Button Interaction** (script.js): Event listeners for number, operator, and equals buttons
- **Calculator Logic** (script.js): Handle arithmetic operations (+, -, *, /) and decimal points
- **Styling** (style.css): Create a usable, visually appealing layout with clear button hierarchy

### Expected Features (when implementing)
- Number input (0-9) and decimal point support
- Basic arithmetic operators: add, subtract, multiply, divide
- Equals button to compute result
- Clear button to reset calculator state
- Error handling for invalid operations (division by zero, etc.)

## Patterns & Conventions

### Event Handling
- Use event delegation on a parent container to handle all button clicks
- Store calculator state (current display, operator, first value) in JavaScript variables
- Update the input field's `value` property to reflect display changes

### CSS Conventions
- Use CSS Grid or Flexbox for calculator button layout (typically 4 columns × 5 rows)
- Maintain consistent spacing and button sizing
- Consider hover states and active states for better UX

### JavaScript Style
- Avoid global variables; encapsulate calculator state
- Use clear function names: `handleNumberClick()`, `handleOperator()`, `calculateResult()`
- Keep display update logic separate from calculation logic

## Files to Review When Starting
1. [index.html](index.html) - Start here to understand required DOM structure
2. [script.js](script.js) - Implement all JavaScript functionality here
3. [style.css](style.css) - Add styling after JavaScript structure is planned

## Integration Points
- HTML elements are queried in JavaScript using class selectors (e.g., `querySelector('.button-grid')`)
- CSS classes are applied dynamically as needed (no current dynamic styling in initial state)
- No external dependencies or build tools - vanilla web stack only

---
**Last Updated**: January 16, 2026
