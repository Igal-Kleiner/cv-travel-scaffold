# Travel Wishlist – Frontend Assignment

## 🧭 Overview

Build a travel wishlist application using React + TypeScript.

The app fetches a list of countries from an API and allows users to manage a personal travel wishlist with sorting, filtering, persistence, and UX behaviors similar to a real product.

The focus is on **state management, React fundamentals, correctness, and reasoning**, not visual design.

---

## 🔌 API

Fetch the list of countries from:

https://dummy-json.mock.beeceptor.com/countries

Response format:

```json
[
  { "name": "Afghanistan", "code": "AF" },
  { "name": "Åland Islands", "code": "AX" }
  //...
]
```

## 🧩 Layout Requirements

### Top Bar

- Search input (filters both lists)
- Sorting controls for wishlist
- Bulk action: clear wishlist

### Main Content

- Screen split into two equal columns:
  - All Countries
  - Wishlist
- Each list scrolls independently
- Each list initially shows 10 items
- “Show more” button loads 10 additional items

## 🌍 All Countries List

- Displays countries not in wishlist
- Supports search
- Clicking “Add”:
  - Removes country from this list
  - Adds it to the wishlist
- Adding is disabled when wishlist reaches 30 countries

## ⭐ Wishlist

### Core Behavior

- Items appear at the top when added
- Each item stores:
  - addedAt timestamp
  - priority (High / Medium / Low)
  - visited state

### Actions per Item

- Remove (returns country to All Countries)
- Set priority
- Toggle visited (visual opacity)

### Removal Rules

- When removed:
  - Priority is cleared
  - Timestamp is cleared

## 🔍 Search

- Search by country name
- Affects both lists

## 🔃 Sorting (Wishlist Only)

- By date added (default, newest first)
- By name (A–Z / Z–A)
- By priority

## 🎯 Filtering (Wishlist Only)

- Filter by priority
- Priority controls should not appear for non-wishlisted countries

## 💾 Persistence

- Wishlist must be saved to localStorage
- On page reload, wishlist is restored

# BONUS

### 🔍 Search

- Highlight matching text

### ⏪ Undo Remove (Bonus)

- When removing a wishlist item:
  - Show “Undo” option for 5 seconds
  - Clicking undo restores the item with all metadata

### 🧹 Bulk Actions

- Clear entire wishlist

## 🛠️ Technical Constraints

- React + TypeScript
- Hooks only
- Tailwind CSS (though styling is less important)
- No UI component libraries
- You may refactor the scaffold as you see fit.
- You may add new components and/or refactor existing ones.
- You may use AI help, including external, but you have to show you prompts.

## 🧪 What We Evaluate

- State modeling
- Immutability
- Derived vs stored state
- Correct hook usage
- Edge case handling
- Code clarity and reasoning

## ⏱️ Time Expectation

~30 minutes live coding

Not all features are expected to be completed.

Focus on clean architecture and correctness over completeness.

**Good luck! 🙂**
