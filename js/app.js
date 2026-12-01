// חלק 2: יצירת כרטיס של זמר
function createSingerCard(singer) {
    const article = document.createElement("article");

    const title = document.createElement("h2");
    title.textContent = singer.name;

    const description = document.createElement("p");
    description.textContent = singer.description;

    const image = document.createElement("img");
    image.src = singer.pic;
    image.alt = singer.name;
    image.width = 200;
    image.height = 200;

    article.appendChild(title);
    article.appendChild(description);
    article.appendChild(image);

    return article;
}

// חלק 2: הצגת הכרטיסים
function showSingers(list, label) {
    const container = document.getElementById("singersContainer");
    container.innerHTML = "";
    document.getElementById("resultsCount").textContent =
        label + " (" + list.length + " מתוך " + singers.length + ")";

    list.forEach(function(singer) {
        const article = createSingerCard(singer);
        container.appendChild(article);
    });
}

// חלק 3: לחצני סינון
function isUnder30(singer) {
    const currentYear = new Date().getFullYear();
    return currentYear - singer.year < 30;
}

document.getElementById("allBtn").addEventListener("click", function() {
    showSingers(singers, "כל הזמרים והזמרות");
});

document.getElementById("femaleBtn").addEventListener("click", function() {
    const filtered = singers.filter(function(singer) {
        return singer.gender === "female";
    });
    showSingers(filtered, "זמרות");
});

document.getElementById("maleBtn").addEventListener("click", function() {
    const filtered = singers.filter(function(singer) {
        return singer.gender === "male";
    });
    showSingers(filtered, "זמרים");
});

document.getElementById("under30Btn").addEventListener("click", function() {
    const filtered = singers.filter(function(singer) {
        return isUnder30(singer);
    });
    showSingers(filtered, "מתחת לגיל 30");
});

document.getElementById("femaleUnder30Btn").addEventListener("click", function() {
    const filtered = singers.filter(function(singer) {
        return singer.gender === "female" && isUnder30(singer);
    });
    showSingers(filtered, "זמרות מתחת לגיל 30");
});

document.getElementById("maleUnder30Btn").addEventListener("click", function() {
    const filtered = singers.filter(function(singer) {
        return singer.gender === "male" && isUnder30(singer);
    });
    showSingers(filtered, "זמרים מתחת לגיל 30");
});

showSingers(singers, "כל הזמרים והזמרות");
