const params = new URLSearchParams(window.location.search)
const game = params.get("game")
const creator = params.get("creator")

const script = document.getElementById("game-code")

document.title = `Pilcrowgames - ${game} by ${creator}`
script.src = `../games_src/${creator}/${game}/main.js`