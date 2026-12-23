# BunkBuddy

A 75% attendance calculator. Enter classes held and attended to see, instantly:

- your attendance percentage
- at 75% or above, how many classes you can still safely bunk
- below 75%, how many you must attend in a row to recover

Extra: several subjects, each with its own result, an overall percentage, and data saved in your browser.

**Live site:** https://prash727.github.io/AscentLabs_BunkBuddy/

## Run it
Download or clone the repo and open `https://prash727.github.io/AscentLabs_BunkBuddy/` in a browser. No install or build step.

Optional tests (needs Node.js): `node test.js`

## Sample output
| Attended / Total | Percentage | Result |
|---|---|---|
| 30 / 40 | 75% | 0 to bunk |
| 20 / 40 | 50% | attend 40 in a row |
| 40 / 40 | 100% | can bunk 13 |

_Add a screenshot: save it as `screenshot.png`, then add `![BunkBuddy](screenshot.png)` here._

## How the maths works
With `a` attended and `t` total:
- Can bunk: `floor((4a - 3t) / 3)`
- Must attend: `3t - 4a`

Inputs that are empty, negative, not whole numbers, or where attended exceeds total are rejected. The percentage is cut (not rounded) to 2 decimals, so 74.999% never shows as 75%.
