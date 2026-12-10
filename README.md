# 📍 QuickRoute: AI-Powered Indoor Navigation
**Smart Campus Navigation for Mumbai University**

[![Live Demo](https://img.shields.io/badge/Demo-Live%20Link-brightgreen?style=for-the-badge)](https://aniruddha-09.github.io/QuickRoute-Campus-Nav/?start=gate_1)
[![GitHub License](https://img.shields.io/github/license/aniruddha-09/QuickRoute-Campus-Nav?style=flat-square)](https://github.com/aniruddha-09/QuickRoute-Campus-Nav/blob/main/LICENSE)

## 📖 Overview
**QuickRoute** is a lightweight, mobile-first indoor navigation system designed to eliminate the frustration of finding labs, seminar halls, and offices in large university buildings. 

Unlike traditional GPS, which fails indoors, QuickRoute utilizes **QR-based entry points** and a custom **coordinate-mapped pathfinding engine** to guide users through complex building layouts with an ultra-modern, "AI Command Center" interface.

---

## 🚀 Key Features
* **Zero-Install Access:** Users scan a QR code at any building entrance to initialize their location instantly via URL parameters.
* **Dijkstra Pathfinding:** Shortest path on the building graph. Hallways use Euclidean distance, and stairs use a fixed cost.
* **Dynamic HUD Interface:** A cinematic, dark-mode UI featuring glassmorphism, glowing neon paths, and real-time navigation logs.
* **Multi-Floor Logic:** Seamlessly handles transitions between floors (Ground, 1st, 2nd) with an integrated floor-switcher.
* **Recruiter Mode:** Built-in "Manual Override" allows users to test the app's functionality even when not physically on campus.

---

## 🛠️ Tech Stack
* **Frontend:** Vanilla ES6+ JavaScript, HTML5, CSS3 (Custom Glassmorphism & Animations)
* **Maps Engine:** [Leaflet.js](https://leafletjs.com/) (Utilizing `L.CRS.Simple` for architectural blueprints)
* **Logic:** Custom Dijkstra pathfinding (`routing.js`)
* **Deployment:** GitHub Pages

---

## 🗺️ How it Works (Technical Architecture)

1.  **QR Initialization:** A QR code at the entrance points to `?start=gate_1`. The app parses this ID to set the user's initial (x, y) coordinates.
2.  **Node Mapping:** The building is mapped into a JSON-based graph of "Nodes" (rooms/intersections) and "Edges" (hallways).
3.  **Path Rendering:** When a target is searched, the engine calculates the shortest path and renders a high-visibility SVG neon polyline across the blueprint.



---

## 🛠️ Installation & Local Setup
1.  **Clone the repository:**
    ```bash
    git clone https://github.com/aniruddha-09/QuickRoute-Campus-Nav.git
    ```
2.  **Open locally:**
    Simply open `index.html` in any modern web browser.
3.  **Simulate QR Scan:**
    Add `?start=gate_1` to the end of your local URL (e.g., `http://127.0.0.1:5500/index.html?start=gate_1`).

---

## 🚧 Roadmap

Already in the app:

- [x] **QR entry:** `?start=` sets the current node. `?building=` selects a building and defaults to IT Block.
- [x] **Manual override:** demo start locations when no QR parameter is present.
- [x] **Dijkstra routing:** shortest path over hallways and stairs. Same-floor edges use Euclidean distance. A floor change costs 300.
- [x] **Multi-floor routes:** Ground, 1st, and 2nd floors, with a floor switcher. On a floor the route is leaving, the map names the stair and the floor to open next.
- [x] **Search and directory:** find labs, offices, and utility rooms by name or type, or pick them from the building sidebar.
- [x] **Route summary:** distance (map units × 0.2, in meters) and estimated walk time for the active route.
- [x] **Blueprint map:** Leaflet `L.CRS.Simple` floor plans, with the route drawn for the floor currently on screen.

Not built yet:

- [ ] **Voice commands:** Web Speech API for hands-free search.
- [ ] **Crowd density:** live busy/idle state for labs. The small room labels are static placeholders (`00`), not a live feed.
- [ ] **AR integration:** directional arrows on a live camera feed.

## Tests

Pathfinding tests use Node's built-in runner:

```bash
node --test
```

---

## 👤 Author
**Aniruddha Yadav** *Computer Engineering Student @ Mumbai University* [GitHub](https://github.com/aniruddha-09) | [LinkedIn](https://www.linkedin.com/in/YOUR_LINKEDIN_USERNAME)

---

> **Note:** This project was developed as a simple problem-solving utility for daily campus life, focusing on reducing friction in indoor navigation.
