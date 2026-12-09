/*************************
*           inputs       *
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
    steps.get(currentStep).plotImage();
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
*           functions    *
**************************/
function showLetter() {
    basic.showString(letters[cursorPos]);
}

function showGuess() {
    basic.showString(currentGuess);
}

/*
* Put the selected letter on the correct position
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
* Set a new word from the wordlist.
* Reset the steps, letters and the current guess.
*/
function newWord() {
    currentStep = 0
    word = words.get(randint(0, words.length));
    currentGuess = ""
    letters = getAllLetters();
    for (let index = 0; index < word.length; index++) {
        currentGuess = currentGuess.concat("_");
    }
    basic.showIcon(IconNames.SmallHeart, 2000);
    showGuess();
}

function getCorrectPositions() : number[] {
    let correctPositions: number[] = [];
    currentLetter = letters.removeAt(cursorPos);
    for (let q = 0; q <= word.length - 1; q++) {
        if (word.charAt(q) == currentLetter) {
            correctPositions.push(q)
        }
    }
    return correctPositions;
}

function goodGuess(correctPositions: number[]) {
    basic.showIcon(IconNames.Yes, 1500);
    correctPositions.forEach(targetPos => currentGuess = replaceLetterAtGuess(currentLetter, targetPos));
    showGuess();
    if (currentGuess == word) {
        basic.showIcon(IconNames.Happy, 3000);
        newWord();
    } else {
        showLetter();
    }
}

function badGuess() {
    currentStep += 1
    steps.get(currentStep).plotImage()
    if (currentStep == steps.length - 1) {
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
let currentStep = 0
let currentGuess = ""
const steps: Image[] = [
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

// List of potential words. Replace with your own (or build something to use a different source for the wordlists)
const words = [
    "appel",
    "vogel",
    "banaan",
    "huisje",
    "wereld"
]
let word = words.get(randint(0, words.length));