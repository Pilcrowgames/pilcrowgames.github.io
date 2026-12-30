const response = await fetch("./all_games.json")
export const games = await response.json()
export const games_by_name = Object.keys(games)
export const games_by_creator = {}
export const games_by_category = {}

for (const [name, data] of Object.entries(games)) {
    games_by_creator[data["creator"]] ??= []
    games_by_creator[data["creator"]].push(name)

    for (const category of data["categories"]) {
        games_by_category[category] ??= []
        games_by_category[category].push(name)
    }
}