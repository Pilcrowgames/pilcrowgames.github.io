import {
    games,
    games_by_category,
    games_by_creator,
} from "./lists.js"

const grid = document.getElementById("card-grid")
const template = document.getElementById("card-template")

const category_dropdown = document.getElementById("categories")
const creator_dropdown = document.getElementById("creators")

const search_bar = document.getElementById("search")
const clear = document.getElementById("clear")

function add_game(image, link, name, description) {

    const card = template.content.cloneNode(true)

    card.querySelector("a").href = link
    card.querySelector("img").src = image
    card.querySelector("h3").textContent = name
    card.querySelector("p").textContent = description

    grid.appendChild(card)
}

function refresh_cards(cards) {
    for (const [card, data] of Object.entries(cards)) {
        const link = new URLSearchParams()
        link.set("game", card)
        link.set("creator", data["creator"])

        add_game(`games_src/${data["creator"]}/${card}/image.svg`, `games/?${link}`, card, data["description"])
    }
}

function refresh_dropdowns(categories, creators) {
    categories.unshift("ALL")
    creators.unshift("ALL")

    for (const category of categories) {
        const option = document.createElement("option")

        option.text = category
        option.value = category

        category_dropdown.appendChild(option)
    }

    for (const creator of creators) {
        const option = document.createElement("option")

        option.text = creator
        option.value = creator

        creator_dropdown.appendChild(option)
    }
}

function get_games(category, creator, search) {
    const new_games = {}
    search = (search || "").toLowerCase()

    for (const [name, data] of Object.entries(games)) {

        if (category === "ALL" || data["category"].includes(category)) {

            if (creator === "ALL" || data["creator"] == creator) {

                if (!search || name.toLowerCase().includes(search)) {
                    new_games[name] = data
                }
            }
        }
    }

    return new_games
}

document.getElementById("clear").addEventListener("click", () => {
    document.getElementById("search").value = ""
})

search_bar.addEventListener("input", () => {
    grid.replaceChildren()
    refresh_cards(get_games(category_dropdown.value, creator_dropdown.value, search_bar.value))
})

refresh_cards(games)
refresh_dropdowns(Object.keys(games_by_category), Object.keys(games_by_creator))
