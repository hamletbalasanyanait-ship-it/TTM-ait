# roaming

Components of the **Ռոումինգ** page (`/roaming`), rebuilt from
https://www.telecomarmenia.am/hy/roaming.

Every style is scoped under `.roam` / `.roam-*` (the older `Roming.jsx` page
uses `rm-*`), so nothing collides. Header and Footer are rendered globally in
`App.jsx`.

## Structure

| File | Section of the page |
| --- | --- |
| `Hero.jsx` | «Բացահայտենք աշխարհը» banner with the map button |
| `Packages.jsx` | «Ինտերնետ ռոումինգում» (5 packages) |
| `Features.jsx` | «Ավելի քան 140 երկրում» (calls / internet / SMS) |
| `GeneralTariffs.jsx` | «Ինտերնետ Ռոումինգում 9 դր/ՄԲ» table + countries note |
| `BestTariffs.jsx` | «Լավագույն սակագները» (flags, operators, table) |
| `UsefulInfo.jsx` | «Օգտակար տեղեկատվություն» (2 cards) |
| `Faq.jsx` | «Հաճախ տրվող հարցեր» accordion |
| `data/*.js` | all texts, prices and links - edit them here |

## Routes

- `/roaming`
- `/roaming/roaming` (the header entry **Ռոումինգ → Ռոումինգ**)

The older `Roming.jsx` page stays untouched on `/roming`.

Scroll-reveal animation is reused from `../business/Reveal`.
Detail links («Մանրամասն», package pages) point to the original site for now.
