// this code is messy and unoptimazed, but it dosn't need to be

import * as gu from "../../game_utils.js";

const canvas = gu.canvas
canvas.width = 400
canvas.height = 250
const ctx = canvas.getContext("2d")

const up_arrow = await gu.load_svg(`<svg xmlns="http://www.w3.org/2000/svg" width="42.275" height="48.747" viewBox="0 0 42.275 48.747"><path d="m26.142 15.41.01 33.337h-9.876l-.01-33.31L6.983 24.7 0 17.716 17.716 0H24.7l17.575 17.575-6.983 6.983z" fill="#ed2b2b"/></svg>`)
const down_arrow = await gu.load_svg(`<svg xmlns="http://www.w3.org/2000/svg" width="42.275" height="48.747" viewBox="0 0 42.275 48.747"><path d="M16.131 33.338 16.122 0h9.876l.01 33.31 9.283-9.263 6.984 6.984-17.717 17.716h-6.983L0 31.174l6.982-6.984z" fill="#ed2b2b"/></svg>`)
const left_arrow = await gu.load_svg(`<svg xmlns="http://www.w3.org/2000/svg" width="48.747" height="42.275" viewBox="0 0 48.747 42.275"><path d="m15.409 16.132 33.338-.01v9.877l-33.311.01 9.263 9.283-6.983 6.983L-.001 24.558v-6.983L17.574 0l6.984 6.982z" fill="#ed2b2b"/></svg>`)
const right_arrow = await gu.load_svg(`<svg xmlns="http://www.w3.org/2000/svg" width="48.747" height="42.275" viewBox="0 0 48.747 42.275"><path d="M33.338 26.143 0 26.153v-9.877l33.311-.01-9.263-9.283L31.031 0l17.717 17.717V24.7L31.173 42.275l-6.984-6.982z" fill="#ed2b2b"/></svg>`)

const arrows = [up_arrow, down_arrow, left_arrow, right_arrow]

var dir = 0
var points = 0

function random1_4() {
    return Math.floor(Math.random() * 4);
}

const buttons = {
    "up": false,
    "down": false,
    "left": false,
    "right": false
}

document.addEventListener("keydown", (e) => {
    const key = e.key.toLowerCase()

    if (key === "w" || key === "arrowup") {
        buttons.up = true
    } else if (key === "s" || key === "arrowdown") {
        buttons.down = true
    } else if (key === "a" || key === "arrowleft") {
        buttons.left = true
    } else if (key === "d" || key === "arrowright") {
        buttons.right = true
    }
})

function game_loop(timestamp) {
    if (!gu.running) return
    ctx.clearRect(0, 0, canvas.width, canvas.height)

    let shift = -1
    const time = time_left()

    if (time < 0) {
        const text = new gu.Text(`Time up! You ended with ${points} points`, "20px Arial")
        text.render(ctx, canvas.width / 2, canvas.height / 2, "center", "middle")
    } else {
        gu.draw_centered(ctx, arrows[dir], 200, 125)

        if (buttons.up) {
            shift = 0
            buttons.up = false
        } else if (buttons.down) {
            shift = 1
            buttons.down = false
        } else if (buttons.left) {
            shift = 2
            buttons.left = false
        } else if (buttons.right) {
            shift = 3
            buttons.right = false
        }

        if (shift == dir) {
            dir = random1_4()
            points += 1
        }

        const text = new gu.Text(`Time: ${pritify_seconds(time)} - ${points} Points`, "15px Arial")
        text.render(ctx, 20, 20)
    }

    requestAnimationFrame(game_loop)
}

dir = random1_4()

const end_time = Date.now() + (30 * 1000);

function time_left() {
    const remaining = end_time - Date.now();

    const seconds = Math.ceil(remaining / 1000);

    return seconds
}

function pritify_seconds(time) {
    const minutes = Math.floor(time / 60);
    const seconds = time % 60;
    
    return `${minutes} : ${seconds}`
}

requestAnimationFrame(game_loop)