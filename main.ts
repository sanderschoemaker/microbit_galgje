input.onLogoEvent(TouchButtonEvent.LongPressed, function () {
    basic.showString(currentGuess)
})
input.onButtonPressed(Button.A, function () {
    if (cursorPos == 0) {
        cursorPos = letters.length - 1
    } else {
        cursorPos += -1
    }
    basic.showString("" + (letters[cursorPos]))
})
function replaceLetterAtGuess(letter: string, targetPos: number) {
    for (let r = 0; r <= currentGuess.length - 1; r++) {
        if (r == targetPos) {
            newGuess = newGuess.concat(letter);
        } else {
            newGuess = newGuess.concat(currentGuess.charAt(r));
        }
    }
    return newGuess
}
input.onButtonPressed(Button.AB, function () {
    stappen.get(currentStap).plotImage()
})
input.onButtonPressed(Button.B, function () {
    if (cursorPos == letters.length - 1) {
        cursorPos = 0
    } else {
        cursorPos += 1
    }
    basic.showString("" + (letters[cursorPos]))
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    currentLetter = letters[cursorPos]
    for (let q = 0; q <= woord.length - 1; q++) {
        if (woord.charAt(q) == currentLetter) {
            console.log("correct letter " + woord.charAt(q) + " at " + q)
            correctPositions.push(q)
        }
    }
    if (correctPositions.length != 0) {
        basic.showIcon(IconNames.Yes, 1500);
        correctPositions.forEach(targetPos => currentGuess = replaceLetterAtGuess(currentLetter, targetPos));
        if (currentGuess == woord) {
            basic.showIcon(IconNames.Fabulous, 3000);
            newWord()
        }
    } else {
        currentStap += 1
        stappen.get(currentStap).plotImage()
        if (currentStap == stappen.length) {
            newWord()
        }
    }
    letters.removeElement(currentLetter);
})
function newWord() {
    currentStap = 0
    woord = woorden.get(randint(0, woorden.length));
    currentGuess = ""
    letters = allLetters
    for (let index = 0; index < woord.length; index++) {
        currentGuess = currentGuess.concat("_");
    }
    basic.showIcon(IconNames.SmallHeart, 2000);
}
let cursorPos = 0
let allLetters: string[] = []
let stappen: Image[] = []
let currentGuess = ""
let currentStap = 0
let letters: string[] = []
let currentLetter = ""
let correctPositions: number[] = []
let newGuess = ""
let woorden = [
    "appel",
    "vogel",
    "banaan",
    "huisje",
    "wereld"
]
stappen = [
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
    # . . # #
    # . . . .
    # # # # #
    `)
]
let woord = woorden.get(randint(0, woorden.length));
allLetters = [
    "a",
    "b",
    "c",
    "d",
    "e",
    "f",
    "g",
    "h",
    "i",
    "j",
    "k",
    "l",
    "m",
    "n",
    "o",
    "p",
    "q",
    "r",
    "s",
    "t",
    "u",
    "v",
    "w",
    "x",
    "y",
    "z"
]
input.onGesture(Gesture.Shake, newWord);
