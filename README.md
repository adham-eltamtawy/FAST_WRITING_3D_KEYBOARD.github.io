# Fast Writing 3D Keyboard

A 3D typing speed game inspired by [Monkeytype](https://monkeytype.com). Test how fast you can type on a 3D  keyboard built completely with HTML, CSS, and JavaScript.

## Live Demo

Play the game in your browser: https://adham-eltamtawy.github.io/FAST_WRITING_3D_KEYBOARD.github.io/

## Features

- **3D CSS keyboard:** Each key has 5 faces (`top`, `left`, `right`, `front`, `back`) arranged in 3D space using `transform-style: preserve-3d`.
- **360° rotation:** Click and drag anywhere on the background to spin the keyboard around.
- **Interactive keys:** Typing on your physical keyboard (or clicking the keys on screen) pushes the 3D buttons down using `translateZ`.
- **60 Seconds challenge:** Random words appear for 60 seconds, flashing green when typed right and red when you make a mistake.

## Built With

- **HTML5:** Page layout, timer, and word display.
- **CSS3:** 3D shapes and key press animations (`rotateX`, `rotateY`, `translateZ`, `transform-origin`, and `z-index`).
- **JavaScript:** timer, random word generator, score counter, and mouse-drag rotation.

## How to Play

1. Click **Start** to begin the 60-second timer.
2. Type the words using your keyboard or by clicking the 3D keys.
3. Click and drag the background anytime to rotate the keyboard.

## Run Locally

1. Clone the repository:
   ```bash
   git clone https://github.com/adham-eltamtawy/FAST_WRITING_3D_KEYBOARD.github.io.git
