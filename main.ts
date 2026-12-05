input.onButtonPressed(Button.A, function () {
    if (cursorPos == 0) {
        cursorPos = letters.length
    } else {
        cursorPos += -1
    }
    basic.showString("" + (letters[cursorPos]))
});
input.onButtonPressed(Button.B, function () {
    if (cursorPos == letters.length) {
        cursorPos = 0
    } else {
        cursorPos += 1
    }
    basic.showString("" + (letters[cursorPos]))
});

function newWord () {
    currentStap = 0
    woord = woorden.get(randint(0, woorden.length));
    currentGuess = "";
    letters = allLetters;
    for (let p = 0; p < woord.length; p++) {
        currentGuess = currentGuess.concat("_");
    }
    basic.showIcon(IconNames.SmallHeart, 2000);
}

let currentGuess = ""
let currentStap = 0
let cursorPos = 0
let letters: string[] = []
let woorden = [
//"appel",
//"vogel",
"banaan"//,
//"huisje",
//"wereld"
]
let stappen = [images.createImage(`
. . . . .
. . . . .
. . # . .
. . . . .
. . . . .
`),images.createImage(
`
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
let allLetters = [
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
input.onGesture(Gesture.ScreenUp, () => basic.showString(currentGuess));
input.onButtonPressed(Button.AB, () => {
    stappen.get(currentStap).plotImage()
    })
input.onLogoEvent(TouchButtonEvent.Released, () => {
    let currentLetter = letters[cursorPos];
    let correctPositions : number[] = [];
    for (let p = 0; p <= woord.length; p++) {
        if (woord.charAt(p) === currentLetter) {
            correctPositions.push(p);
        }
    }
    if (correctPositions.length !== 0) {
        basic.showIcon(IconNames.Yes, 1500);
        correctPositions.forEach(targetPos => currentGuess = replaceLetterAtGuess(currentLetter, targetPos));
    } else {
        currentStap++;
        letters.removeElement(currentLetter);
        stappen.get(currentStap).plotImage()
    }
});

function replaceLetterAtGuess(letter:string, targetPos:number) : string {
    let newGuess = "";
    for (let p = 0; p < currentGuess.length; p++) {
        if (p == targetPos) {
            newGuess = newGuess.concat(letter);
        } else {
            newGuess = newGuess.concat(currentGuess.charAt(p));
        }
    }
    return newGuess;
}