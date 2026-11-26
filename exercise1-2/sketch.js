let hamletText;

async function setup() {
    hamletText = await loadStrings("assets/hamlet.txt");

    createCanvas(600, 400);
    background(240);
    textAlign(CENTER, CENTER);

    let words = getWords(hamletText);

    textSize(countOccurrences(words, "Hamlet"));
    text("Hamlet", 300, 90);

    textSize(countOccurrences(words, "Horatio"));
    text("Horatio", 300, 200);

    textSize(countOccurrences(words, "Ophelia"));
    text("Ophelia", 300, 280);

    textSize(countOccurrences(words, "Denmark"));
    text("Denmark", 300, 340);
}

function getWords(lines) {
    let words = [];

    for (let line of lines) {
        let parts = splitTokens(line, " ,.!'?[]();\\-:*%&=@#{}\"/\\\\_<>~");

        for (let word of parts) {
            words.push(word);
        }
    }

    return words;
}

function countOccurrences(words, searchWord) {
    let count = 0;

    for (let word of words) {
        if (word.toLowerCase() === searchWord.toLowerCase()) {
            count++;
        }
    }

    return count;
}
