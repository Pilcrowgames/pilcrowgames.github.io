export const canvas = document.getElementById("screen")

const keys = {}
const buttons = [false, false, false]

let scale_ = 1
let mouse_x = 0
let mouse_y = 0
let scroll = 0

document.addEventListener("keydown", (e) => {
    keys[e.key.toLowerCase()] = true
})

document.addEventListener("keyup", (e) => {
    keys[e.key.toLowerCase()] = false
})

canvas.addEventListener("mousemove", (e) => {
    const rect = canvas.getBoundingClientRect()

    mouse_x = (e.clientX - rect.left) / scale_
    mouse_y = (e.clientY - rect.top) / scale_
})

canvas.addEventListener("mousedown", (e) => {
    buttons[e.button] = true
})

canvas.addEventListener("mouseup", (e) => {
    buttons[e.button] = false
})

canvas.addEventListener("contextmenu", (e) => {
    e.preventDefault()
})

canvas.addEventListener("wheel", (e) => {
    e.preventDefault()
    scroll += Math.sign(e.deltaY)
}), { passive: false }

export function mouse_scroll() {
    return scroll
}

export function reset_scroll() {
    scroll = 0
}

export function key(key) {
    return keys[key.toLowerCase()] || false
}

export function mouse_pos() {
    return [mouse_x, mouse_y]
}

export function mouse_button() {
    return buttons
}

export function load_image_URL(path) {
    const img = new Image()
    img.src = path
    return img
}

export async  function load_svg(code) {
    const img = new Image()
    img.src = img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(code)
    await img.decode()
    return img
}

export function scale(img, width, height) {
    img.width = width
    img.height = height
}

export function scale_by(img, factor) {
    img.width = img.width * factor
    img.height = img.height * factor
}

export class Text{
    constructor(text, font="30px Arial", colour="black") {
        this.text = text
        this.font = font
        this.colour = colour
    }

    render(ctx, x, y, posx="left", posy="alphabetic") {
        ctx.textAlign = posx
        ctx.textBaseline = posy

        ctx.font = this.font
        ctx.fillStyle = this.colour
        ctx.fillText(this.text, x, y)
    }
}

export let running = true

export function pause() {running = false}

export function resume() {running = true}

export function draw_centered(ctx, img, x, y) {ctx.drawImage(img, x - img.width / 2, y - img.height / 2)}