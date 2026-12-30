# How to Contribute

To contribute to Pilcrowgames, you need to follow the rules exacly.

If you have not contributed before, make a folder in `games_src`, and name it your GitHub username.
In that folder, make another folder, named you game **exactly**. If you game is called "Super Racer", **Do not**
name the folder `super_racer`. Then, in that folder, make a file called `main.js`, and and image called `image.svg`.
The image must have an aspect ratio of 2 to 1. `main.js` will have the code for you game. It is a module, so you can import
things. I would recommend starting the file with

```js
import * as gu from "../../game_utils.js"

const canvas = gu.canvas
const ctx = canvas.getContext("2d")
```

The module `gu` has many utilities for games. You can see the full list 
[here](https://github.com/Pilcrowgames/pilcrowgames.github.io/blob/main/gu.md).

You also need to add you game to `all_games.json`. Add something like

```json
"Game Name": {
    "creator": "github_username",
    "categories": ["catagoty1","catagoty2"],
    "description": "description"
}
```

`Game Name` and `github_username` must match you username and game name. Add as many categories that apply, but don't make up new ones unless you have to.
    
