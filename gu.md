# Pilcrowgame's `game_utils`

`game_utils` has many useful features and functions for making games! This page tells you how to use each one

# 1. key()

`gu.key()` allows you to poll if a key is held down. `gu.key("a")` will return true if a is currently pressed. use
`"ArrowUp"`, `"ArrowDown"`, `"ArrowLeft"`, and `"ArrowRight"` for the arrow keys.

# 2. scroll() and reset_scroll()

`gu.scroll` will tell you how much the user has scrolled, and `gu.reset_scroll()` will set it back to 0.

# 3. mouse_pos() and mouse_buttons()

`gu.mouse_pos()` will return an array of where the cursor is on the canvas, and `gu.mouse_buttons()` will return an array of what mouse
buttons are pressed.

# 4. load_image_URL() and load_svg()

`gu.load_image_URL()` will return an Image() with the url as it's `src`.
Pass the XML for an SVG into `gu.load_svg()`, and it will return it as an image. You must use `await` with `gu.load_svg()`.

# 5. scale() and scale_by()

Call it like 

```javascript
gu.scale(img, new_width, new_height)
```

**It does not return a new image.**

`gu.scale_by()` scales it by a factor, so 

```javascript
gu.scale_by(img,2)
```

will make it twice as big.

# 6. Text()

`new Text()` will return a Text object. `Text()` takes this arguments.

1. The text it contains
2. The font (default of "30px Arial")
3. The colour (default "black")

You then display the text with `text.render()`. `render()` takes 

1. The context
2. The x coordinate
3. The y coordinate
4. The positing on the x axis (defualt "left")
5. The positing on the y axis (defualt "alphabetic")

```javascript
const text = new gu.Text("Hello!")
text.render(ctx, 100, 100)
```


