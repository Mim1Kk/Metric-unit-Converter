# Metric/Imperial Unit Converter

I built this small web app to practice JavaScript and DOM manipulation. You type in a number, hit Convert, and it shows you that number as meters and feet, liters and gallons, and kilograms and pounds, converted both ways at once.

**Try it live:** [mim1kk.github.io/Metric-unit-Converter](https://mim1kk.github.io/Metric-unit-Converter/)

## Features

- Converts three unit categories from a single input:
  - **Length:** meters ↔ feet
  - **Volume:** liters ↔ gallons
  - **Mass:** kilograms ↔ pounds
- Shows results in both directions for each category
- Results rounded to 2 decimal places
- Handles empty input by showing zero values
- **Reset** button clears the input and the results
- Dark themed card layout built with CSS Flexbox

## Running it yourself

There's nothing to install. Just clone the repo and open the page:

```bash
git clone https://github.com/Mim1Kk/Metric-unit-Converter.git
cd Metric-unit-Converter
```

Then open `index.html` in your browser and you're done.

## The numbers I used

| Category | Conversion |
|----------|-----------|
| Length   | 1 meter = 3.28 feet |
| Volume   | 1 gallon = 3.785 liters |
| Mass     | 1 kilogram = 2.2 pounds |

These are rounded values, so they're good for everyday use but not for anything that needs precision.

## How it's put together

- `index.html` holds the structure of the page
- `index.css` handles the dark theme and the card layout (mostly Flexbox)
- `index.js` has the conversion logic and the button click handlers

No frameworks or libraries, just plain HTML, CSS and JavaScript. The font is [Inter](https://fonts.google.com/specimen/Inter) from Google Fonts.

## What I'd like to add next

- Make it work properly on phones (right now the layout uses fixed widths)
- Convert live while typing instead of needing a button
- Add more units, like temperature or kilometers and miles
- Show a friendly message when the input isn't valid
