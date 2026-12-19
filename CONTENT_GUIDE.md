# Content guide
| File | Holds |
|---|---|
| `src/data/profile.js` | name, headline, about, contact, education, navigation |
| `src/data/skills.js` | skill groups |
| `src/data/projects.js` | projects |

## Project fields
`id` (unique), `title`, `category` (Web, Mobile, AI, Desktop, Game or your own), `shortDescription`, `description`, `technologies` (list), `github`, `demo`, `cover`, `screenshots` (list), `architecture`, `video`, `featured` (true = full width), `displayOrder` (small first), `status` ("placeholder" shows Sample; "real" hides it).

Empty fields are hidden. A missing cover shows a designed placeholder.

## Images
Put them in `public/assets/projects/<id>/`. Use WebP, 1600×1000 for covers, ideally under 300 KB. Names are case-sensitive.
