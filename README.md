# Fast Writing 3D Keyboard

A fun 3D typing game inspired by [Monkeytype](https://monkeytype.com "Monkeytype"). Test how fast you can type while using a 3D mechanical keyboard built with pure CSS!

## Features

- **3D Keyboard with CSS:** The keyboard and every button are made with 5 3D sides (`top`, `left`, `right`, `front`, `back`) using `transform-style: preserve-3d`.
- **360° Rotation:** Click and drag the background with your mouse to rotate the keyboard and see it from any angle.
- **Real Key Animation:** Pressing keys on your real keyboard (or clicking them on screen) pushes the 3D buttons down (`translateZ`) just like a real keyboard.
- **Typing Challenge:** Gives you random words to type with a 60-second timer. Turns green when you get a word right, and red when you make a mistake.

## Languages Used

- **HTML5:** For the keyboard buttons, timer, and typing box.
- **CSS3:** For the 3D shapes and angles (`rotateX`, `rotateY`, `translateZ`, `transform-origin`, and `z-index`).
- **JavaScript:** For the game timer, random words, score, and mouse rotation.

## How to Run Locally

1. Download or clone this project:
   ```bash
   git clone https://github.com
   ```
2. Open the project folder:
   ```bash
   cd FAST_WRITING_3D_KEYBOARD.github.io
   ```
3. Open `index.html` in your browser to play.

## How to Play

1. Click the **Start** button to start the 60-second timer and get your first word.
2. Type the words using your **real keyboard** or by **clicking the 3D keys** on the screen.
3. **Click and drag the background** anytime to rotate the keyboard.

## What I Learned

This was my first time making a 3D object with CSS, and it was super cool! I learned how to build 3D shapes using `rotateY(90deg)`, `transform-origin`, `translateZ`, `inset`, and `z-index`.

## How I Used AI

I only used AI to learn what these new CSS 3D commands do since this was my first 3D project. I wrote the code myself and didn't paste anything I didn't understand.

## Author

- **Email:** adhamahmedbah@gmail.com
