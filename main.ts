input.onButtonPressed(Button.A, function () {
    if (cursorPos == 0) {
        cursorPos = letters.length
    } else {
        cursorPos += -1
    }
    basic.showString("" + (letters[cursorPos]))
})
input.onLogoEvent(TouchButtonEvent.LongPressed, function () {
    basic.showString(currentGuess)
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
    if (cursorPos == letters.length) {
        cursorPos = 0
    } else {
        cursorPos += 1
    }
    basic.showString("" + (letters[cursorPos]))
})

input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    currentLetter = letters[cursorPos]
    for (let q = 0; q <= woord.length; q++) {
        if (woord.charAt(q) == currentLetter) {
            correctPositions.push(q)
        }
    }
    if (correctPositions.length != 0) {
        basic.showIcon(IconNames.Yes, 1500);
        correctPositions.forEach(targetPos => currentGuess = replaceLetterAtGuess(currentLetter, targetPos));
        if (currentGuess === woord) {
            basic.showIcon(IconNames.Fabulous,3000);
            music.play(music.builtInPlayableMelody(Melodies.BaDing), music.PlaybackMode.UntilDone)
            newWord();
        }
    } else {
        currentStap += 1
        letters.removeElement(currentLetter);
        stappen.get(currentStap).plotImage()
        if (currentStap === stappen.length) {
            music.play(music.builtInPlayableMelody(Melodies.Funeral), music.PlaybackMode.UntilDone)
            newWord();
        }
    }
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
let currentLetter = ""
let cursorPos = 0
let allLetters: string[] = []
let letters: string[] = []
let currentStap = 0
let currentGuess = ""
let newGuess = ""
let correctPositions: number[] = []
let woorden = ["appel",
    "vogel",
    "banaan",
    "huisje",
    "wereld"]
let stappen = [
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
