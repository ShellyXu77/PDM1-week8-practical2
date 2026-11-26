let reviews;
let review = "Press any key";
let label;

async function setup() {
    reviews = await loadStrings("assets/imdb_labelled.txt");

    createCanvas(400, 300);
    textSize(20);
    textAlign(CENTER, CENTER);
}

function draw() {
    background(240);

    if (label === "1") {
        fill(0, 150, 0);
    } else {
        fill(200, 0, 0);
    }

    text(review, 20, 20, 360, 260);
}

function keyPressed() {
    let index = floor(random(reviews.length));
    let parts = reviews[index].split("\t");

    review = parts[0];
    label = parts[1];

    draw();
}