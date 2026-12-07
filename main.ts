/*************************
*           inputs             *
**************************/
input.onGesture(Gesture.Shake, newWord);

input.onLogoEvent(TouchButtonEvent.LongPressed, showGuess);

input.onButtonPressed(Button.A, () => {
    if (cursorPos == 0) {
        cursorPos = letters.length - 1
    } else {
        cursorPos += -1
    }
    showLetter();
});

input.onButtonPressed(Button.AB, function () {
    stappen.get(currentStap).plotImage();
})

input.onButtonPressed(Button.B, function () {
    if (cursorPos == letters.length - 1) {
        cursorPos = 0
    } else {
        cursorPos += 1
    }
    showLetter();
})

input.onLogoEvent(TouchButtonEvent.Pressed, processGuess)

/*************************
*           functions        *
**************************/
function showLetter() {
    basic.showString(letters[cursorPos]);
}

function showGuess() {
    basic.showString(currentGuess);
}

/*
* Zet de letter op het geraden woord op de juiste positie
*/
function replaceLetterAtGuess(letter: string, targetPos: number) {
    let newGuess = "";
    for (let r = 0; r <= currentGuess.length - 1; r++) {
        if (r == targetPos) {
            newGuess = newGuess.concat(letter);
        } else {
            newGuess = newGuess.concat(currentGuess.charAt(r));
        }
    }
    return newGuess
}

/*
* Zet een nieuw woord uit de woordenlijst
* Leeg de stappen en het geraden woord.
*/
function newWord() {
    currentStap = 0
    woord = woorden.get(randint(0, woorden.length));
    currentGuess = ""
    letters = getAllLetters();
    for (let index = 0; index < woord.length; index++) {
        currentGuess = currentGuess.concat("_");
    }
    basic.showIcon(IconNames.SmallHeart, 2000);
    showGuess();
}

function getCorrectPositions() : number[] {
    let correctPositions: number[] = [];
    currentLetter = letters.removeAt(cursorPos);
    for (let q = 0; q <= woord.length - 1; q++) {
        if (woord.charAt(q) == currentLetter) {
            correctPositions.push(q)
        }
    }
    return correctPositions;
}

function goodGuess(correctPositions: number[]) {
    basic.showIcon(IconNames.Yes, 1500);
    correctPositions.forEach(targetPos => currentGuess = replaceLetterAtGuess(currentLetter, targetPos));
    showGuess();
    if (currentGuess == woord) {
        basic.showIcon(IconNames.Happy, 3000);
        newWord();
    } else {
        showLetter();
    }
}

function badGuess() {
    currentStap += 1
    stappen.get(currentStap).plotImage()
    if (currentStap == stappen.length - 1) {
        basic.showIcon(IconNames.Sad, 3000);
        newWord();
    }
}

function processGuess() {
    const correctPositions = getCorrectPositions();

    if (correctPositions.length != 0) {
        goodGuess(correctPositions);
    } else {
        badGuess();
    }
}

function getAllLetters(): string[] {
    return ["a", "b", "c",
        "d", "e", "f", "g",
        "h", "i", "j", "k",
        "l", "m", "n", "o",
        "p", "q", "r", "s",
        "t", "u", "v", "w",
        "x", "y", "z"
    ]
}

/*************************
*           variables        *
**************************/
let cursorPos = 0

let currentLetter = ""
let letters: string[] = []
let currentStap = 0
let currentGuess = ""
const stappen: Image[] = [
    images.createImage(`
    . . . . .
    . . . . .
    . . # . .
    . . . . .
    . . . . .
    `),
    images.createImage(`
    . . . . .
    . . . . .
    . . . . .
    . . . . .
    # # # # #
    `),
    images.createImage(`
    # . . . .
    # . . . .
    # . . . .
    # . . . .
    # # # # #
    `),
    images.createImage(`
    # # # # #
    # . . . .
    # . . . .
    # . . . .
    # # # # #
    `),
    images.createImage(`
    # # # # #
    # . . # .
    # . . . .
    # . . . .
    # # # # #
    `),
    images.createImage(`
    # # # # #
    # . . # .
    # . # # #
    # . . . .
    # # # # #
    `)
]
const woorden = [
    "appel",
    "vogel",
    "banaan",
    "huisje",
    "wereld"
]
let woord = woorden.get(randint(0, woorden.length));