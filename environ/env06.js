let environmentTitle = "A Hungry Horse at Sea";

//info on Seuin Sky
let mainEntity = {
    name: "Seuin Sky",
    species: "Uma",
    hunger: "starving",
    mood: "lazy",
    favoriteFood: "Carats and Fish",
    favoriteElement: "fishing",
};

//mood array
let moods = ["lazy", "neutral", "encouraged", "sleepy", "upset", "angry"];

//boat text (normal version is saved so it can be restored later)
let boatCondition = "The boat is drifting along the waves. Its wood is barely holding itself together with the weight of you and Seuin Sky.";
const normalBoat = boatCondition;
const fullBoat = "The boat can't hold any more fish! Seuin Sky will throw you overboard!";

//fish function
let fishCaught = 0;
let fishPile = [];

//track time
let pageOpened = Date.now();
let activeInfo = "";

console.log("Environment Title:", environmentTitle);
console.log("Main Entity:", mainEntity);
console.log("Boat Condition:", boatCondition);
console.log("Fish Caught:", fishCaught);
console.log("Page Opened:", pageOpened);
console.log("Active Information Panel:", activeInfo);

//Time
function formatDuration(milliseconds) {
    let totalSeconds = Math.floor(milliseconds / 1000);

    let hours = Math.floor(totalSeconds / 3600);
    let minutes = Math.floor((totalSeconds % 3600) / 60);
    let seconds = totalSeconds % 60;

    return hours + " hours, " + minutes + " minutes, " + seconds + " seconds";
}


//Info panel
function showInfo(section) {
    activeInfo = section;

    let output = "";

    if (section == "title") {
        output =
            "<h2>Environment Title</h2>" +
            "<p>" + environmentTitle + "</p>";
    }

    else if (section == "entity") {
        output =
            "<h2>" + mainEntity.name + "</h2>" +
            "<p><strong>Species:</strong> " + mainEntity.species + "</p>" +
            "<p><strong>Mood:</strong> " + mainEntity.mood + "</p>" +
            "<p><strong>Hunger:</strong> " + mainEntity.hunger + "</p>" +
            "<p><strong>Favorite Food:</strong> " + mainEntity.favoriteFood + "</p>" +
            "<p><strong>Favorite Element:</strong> " + mainEntity.favoriteElement + "</p>";
    }

    else if (section == "boat") {
        output =
            "<h2>Boat Condition</h2>" +
            "<p>" + boatCondition + "</p>";
    }

    else if (section == "time") {
        output =
            "<h2>Time at Sea</h2>" +
            "<p><strong>Time Stuck at Sea:</strong> " +
            formatDuration(Date.now() - pageOpened) + "</p>";
    }

    else if (section == "fish") {
        output =
            "<h2>Fishing Report</h2>" +
            "<p><strong>Fish Caught:</strong> " + fishCaught + "</p>" +
            "<p>Click a fish image below to catch a fish!</p>";
    }

    $("#info-display").html(output);
}


//Mood array
function updateSeuinMood() {

    if (fishCaught < 3) {
        mainEntity.mood = moods[0];
    }

    else if (fishCaught < 5) {
        mainEntity.mood = moods[1];
    }

    else if (fishCaught < 10) {
        mainEntity.mood = moods[2];
    }

    else if (fishCaught < 15) {
        mainEntity.mood = moods[3];
    }

    else if (fishCaught < 20) {
        mainEntity.mood = moods[4];
    }

    else {
        mainEntity.mood = moods[5];
    }

    console.log("Seuin Sky's current mood:", mainEntity.mood);
}

function updateSeuinHunger() {

    if (fishCaught == 0) {
        mainEntity.hunger = "starving";
    }

    else if (fishCaught == 1) {
        mainEntity.hunger = "hungry";
    }

    else {
        mainEntity.hunger = "satisfied";
    }

    console.log("Seuin Sky's current hunger:", mainEntity.hunger);
}

// Seuin Sky animate Feed
function hopSeuin() {
    $("#seuin-sky img")
        .stop(true, true)
        .animate({ top: "-40px" }, 150)
        .animate({ top: "0px" }, 150)
        .animate({ top: "-25px" }, 120)
        .animate({ top: "0px" }, 120);
}

$("#seuin-sky").mouseenter(function () {
    $("#bubble-text").text("Would you like to feed Seuin a fish?");
    $("#seuin-bubble").stop(true, true).fadeIn(200);
});

$("#seuin-sky").mouseleave(function () {
    $("#seuin-bubble").stop(true, true).fadeOut(200);
});

$("#feed-button").click(function () {
    if (fishPile.length == 0) {
        $("#bubble-text").text("You don't have any fish to feed me!");
        return;
    }

    fishPile.pop();                      // removes the newest fish from the pile
    fishCaught = fishPile.length;

    $("#bubble-text").text("Yum! Thank you!");
    hopSeuin();
    refreshDisplay();
});

// fish pile
function renderPile() {
    $("#fish-pile").empty();

    for (let i = 0; i < fishPile.length; i++) {
        let col = i % 4;
        let row = Math.floor(i / 4);
        let tilt = ((i * 37) % 50) - 25;

        $("<img>")
            .attr("src", fishPile[i])
            .attr("alt", "A caught fish")
            .css({
                left: (col * 28 + (row % 2) * 12) + "px",
                bottom: (row * 22) + "px",
                transform: "rotate(" + tilt + "deg)"
            })
            .appendTo("#fish-pile");
    }
}


// one place that updates everything when the fish count changes
function refreshDisplay() {
    updateSeuinMood();
    updateSeuinHunger();
    renderPile();

    if (fishCaught >= 20) {
        boatCondition = fullBoat;
        $("#environment-output").html(
            "<p><strong>Seuin Sky:</strong> You're harming the fish-cosystem!</p>"
        );
        console.log("Seuin Sky: You're harming the fish-cosystem!");
    } else {
        boatCondition = normalBoat;
        $("#environment-output").empty();
    }

    // refresh whichever information panel is currently visible
    if (activeInfo != "") {
        showInfo(activeInfo);
    }
}


//Fish Clicker
$(".below_zone img").click(function () {

    if (fishCaught >= 20) {
        console.log("You have reached the maximum number of fish!");
        return;
    }

    fishPile.push($(this).attr("src"));
    fishCaught = fishPile.length;
    console.log("Fish caught:", fishCaught);

    moveFishRandomly($(this).parent());
    refreshDisplay();
});

// fish hover 
$(".fih-box img").mouseenter(function () {
    $(this).next("p").stop(true, true).fadeIn(150);
});

$(".fih-box img").mouseleave(function () {
    $(this).next("p").stop(true, true).fadeOut(150);
});

//Fish position
function placeFish() {
    let zoneWidth = $(".below_zone").width();

    $(".fih-box").each(function (i) {
        let boxWidth = $(this).outerWidth();
        let gap = (zoneWidth - 3 * boxWidth) / 4;

        $(this).css({
            left: (gap + i * (boxWidth + gap)) + "px",
            top: "100px"
        });
    });
}

placeFish();

// slides a fish to a random spot inside the below_zone
function moveFishRandomly(box) {
    let zone = $(".below_zone");
    let maxLeft = Math.max(0, zone.width() - box.outerWidth());
    let maxTop = Math.max(0, zone.height() - box.outerHeight());

    box.stop(true).animate({
        left: (Math.random() * maxLeft) + "px",
        top: (Math.random() * maxTop) + "px"
    }, 600);
}

//Boat click: throw fish overboard
$("#boat").click(function () {
    let answer = prompt("How many fish do you throw overboard? (0-15)");

    if (answer === null) {
        return;   // they pressed Cancel
    }

    let amount = parseInt(answer);

    if (isNaN(amount) || amount < 0 || amount > 15) {
        alert("Please enter a number from 0 to 15.");
        return;
    }

    let before = fishPile.length;
    fishPile.length = Math.max(0, before - amount);
    fishCaught = fishPile.length;

    if (fishCaught < before) {
        shakeBoat();
    }

    console.log("Fish thrown overboard:", amount, "| Fish left:", fishCaught);

    refreshDisplay();
});

// Boat shakes
function shakeBoat() {
    $("#boat img")
        .stop(true, true)
        .animate({ left: "-8px" }, 50)
        .animate({ left: "8px" }, 50)
        .animate({ left: "-6px" }, 50)
        .animate({ left: "6px" }, 50)
        .animate({ left: "0px" }, 50);
}

$("#title-button").click(function () {
    showInfo("title");
});

$("#entity-button").click(function () {
    showInfo("entity");
});

$("#boat-button").click(function () {
    showInfo("boat");
});

$("#time-button").click(function () {
    showInfo("time");
});

$("#fish-button").click(function () {
    showInfo("fish");
});


setInterval(function () {
    if (activeInfo == "time") {
        showInfo("time");
    }
}, 1000);