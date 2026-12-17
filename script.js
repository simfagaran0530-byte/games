
function openGame(url) {
    window.open(url, "_blank");
}

function searchGames() {
    let search = document.getElementById("search").value.toLowerCase();

    let games = document.querySelectorAll(".game-card");

    games.forEach(function(game) {
        let name = game.getAttribute("data-name");

        if (name.includes(search)) {
            game.style.display = "block";
        } else {
            game.style.display = "none";
        }
    });
}
