# Dark Mode Implementation Demo

This is a small demo project I made to understand how dark mode works in a basic frontend setup. The main idea was to create a simple page where the user can switch between light mode and dark mode, and the selected theme should stay saved even after refreshing the page.

I used plain HTML, CSS, and JavaScript for this because the task was more about understanding the concept properly than using any big framework.

## Project Files

- `index.html` for the page structure
- `style.css` for styling both light mode and dark mode
- `script.js` for theme switching and saving the selected theme
- `notes.md` for short research notes, observations, and testing points

## How to Run the Project

1. Open this project folder.
2. Open `index.html` in any browser.
3. You will see the demo page with a theme toggle button.
4. Click the button to change the theme.
5. Refresh the page and check whether the selected theme is still saved.

## What This Project Does

- Switches between light mode and dark mode
- Saves the selected theme using `localStorage`
- Loads the saved theme when the page is opened again
- Uses system theme preference if no theme was saved earlier

## Steps to Reproduce

1. Open the page for the first time.
2. Check which theme is loaded by default.
3. Click the toggle button once and observe the theme change.
4. Refresh the browser.
5. Confirm that the same theme is still applied.
6. If needed, clear `localStorage` from the browser and reload the page to test the default behavior again.

## Expected Output

When the button is clicked, the page should switch themes immediately. After refreshing the page, the same selected theme should remain applied instead of resetting.

## Final Note

This project is intentionally small and simple. The goal was to make the dark mode feature easy to understand, easy to test, and easy for another student or intern to run without extra setup.
