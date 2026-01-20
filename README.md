## Todobase (Mini Project)

This is a small, focused mini project inspired by the interaction model of Google Keep, created to demonstrate clean UI.

---

## What it includes

- Expand on focus composer for adding notes
- Safe click outside behavior to avoid accidental data loss
- Inline editing with explicit save and cancel
- Delete notes
- Masonry style layout with independent card heights
- Local persistence using localStorage
- Fully typed with TypeScript

---

## Design focus

Creation and editing are treated as separate interaction flows.  
The composer handles temporary input, while saved notes remain static until explicitly edited.

Shared behavior such as persistence and click outside handling is isolated using small custom hooks to keep components focused on intent.

---

## Tech stack

- React
- TypeScript
- Vite
- Tailwind CSS

---

## Notes

This mini project is intentionally scoped to stay small, complete, and easy to reason about.  
It can be extended further, but the current version focuses on interaction quality and code clarity.
