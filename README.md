# Fast Writing 3D Keyboard

A 3D typing speed game inspired by [Monkeytype](https://monkeytype.com). Test how fast you can type while watching a 3D mechanical keyboard built completely with pure CSS!

## Live Demo

Play the game in your browser: **[Fast Writing 3D Keyboard(https://adham-eltamtawy.github.io/FAST_WRITING_3D_KEYBOARD.github.io/)**

## Features

- **Pure CSS 3D Keyboard:** Every single key is built with 5 3D faces (`top`, `left`, `right`, `front`, `back`) using `transform-style: preserve-3d`.
- **360° Rotation:** Click and drag anywhere on the background to rotate the keyboard and inspect it from any angle.
- **Interactive Key Presses:** Typing on your physical keyboard (or clicking the keys on screen) pushes the 3D buttons down with `translateZ`, just like a real mechanical switch.
- **60-Second Typing Challenge:** Generates random words to type against a 60-second timer. Words flash green when typed right and red when you make a mistake.

## Built With

- **HTML5:** Structure for the keyboard keys, timer, and word display.
- **CSS3:** All the 3D geometry and animations using `rotateX`, `rotateY`, `translateZ`, `transform-origin`, and `z-index`.
- **JavaScript:** Game logic, 60-second countdown, random word generator, score tracking, and mouse-drag rotation.

## How to Play

1. Hit the **Start** button to begin the 60-second timer and get your first word.
2. Type the words using your **real keyboard** or by **clicking the 3D keys** on the screen.
3. **Click and drag the background** anytime to spin the keyboard around.

## Run Locally

1. Clone the repository:
   ```bash
   git clone [https://github.com](https://github.com/adham-eltamtawy/FAST_WRITING_3D_KEYBOARD.github.io.git)
   ```
2. Open the `index.html` file in your browser.

## What I Learned

This was my first time building 3D objects with CSS, and it was super fun to figure out. I learned how to construct 3D shapes from flat elements using `rotateY(90deg)`, `transform-origin`, `translateZ`, `inset`, and `z-index`.

## How I Used AI

I only used AI to understand what new CSS 3D properties do since this was my first 3D project. I wrote all the code myself and didn't copy-paste anything I didn't understand.
And also for giving me may words to put it in  `let words ` 

## Author

- **Email:** adhamahmedbah@gmail.com
