# Treemap Diagram Visualization — FreeCodeCamp Project

This project is a **D3.js treemap diagram** built to fulfill the FreeCodeCamp *Data Visualization Certification* requirements.

It visualizes hierarchical data as a treemap, where each rectangle represents a data point, sized proportionally to its value. Users can interact with a tooltip to see detailed information.

---

## 🎯 User Stories Implemented

1. **Title** with `id="title"`
2. **Description** with `id="description"`
3. Data represented as `<rect>` elements with `class="tile"`
4. At least **2 different fill colors** used for tiles
5. Each tile has `data-name`, `data-category`, and `data-value` attributes
6. Tile areas correspond to `data-value` (larger values → bigger tiles)
7. **Legend** with `id="legend"`
8. Legend contains `<rect>` elements with `class="legend-item"`
9. Legend uses at least **2 different fill colors**
10. Interactive **tooltip** with `id="tooltip"`
11. Tooltip includes `data-value` corresponding to the active tile

---

## 📊 Datasets You Can Use

- **Kickstarter Pledges**: [kickstarter-funding-data.json](https://cdn.freecodecamp.org/testable-projects-fcc/data/tree_map/kickstarter-funding-data.json)
- **Movie Sales**: [movie-data.json](https://cdn.freecodecamp.org/testable-projects-fcc/data/tree_map/movie-data.json)
- **Video Game Sales**: [video-game-sales-data.json](https://cdn.freecodecamp.org/testable-projects-fcc/data/tree_map/video-game-sales-data.json)

**Choose one dataset for your project.**

---

## 🛠️ Tech Stack

- **D3.js v7** (treemap layout, scales, and tooltips)
- **HTML5 / CSS3** (structure & styling)
- **JavaScript (ES6)**

---

## 🚀 How to Run

1. Clone this repo or copy the `index.html` file.
2. Open `index.html` in a browser.
3. The treemap will fetch the dataset and render automatically.
4. Hover over any tile to view name, category, and value details.

---

## ✅ Tests

FreeCodeCamp’s testing bundle is included:

```html
<script src="https://cdn.freecodecamp.org/testable-projects-fcc/v1/bundle.js"></script>
```

Use the FCC test suite in your browser to confirm all user stories pass.

---

## 📸 Preview

- Tiles colored by category
- Tile size proportional to value
- Legend displaying categories
- Tooltip showing detailed information on hover

---

## 📜 License

This project is for educational purposes under the FreeCodeCamp curriculum.

---

👨‍💻 **Author**: Denote
