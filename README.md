<<<<<<< HEAD
# rent-or-buy-anaything
un chantier de marketplace en 2.5D
=======
# Scaphy-3D (Fournitures de musculation 3D)

A 3D interactive showcase for fitness equipment built with **Babylon.js**. This application allows users to navigate through a virtual space and interact with 3D representations of gym equipment that link to external resources.

## 🚀 Features

- **Interactive 3D Environment**: A skybox-enclosed scene with a textured ground and various 3D objects.
- **Dynamic Controls**: Move using keyboard shortcuts (WASD/ZQSD) and explore with mouse-driven camera controls.
- **Interactive Objects**: Clickable 3D cubes with custom textures that open external links in new tabs.
- **Responsive Design**: Automatically adjusts to window resizing.

## 🛠️ Stack

- **Language**: JavaScript (ES6 via Babel standalone)
- **Engine**: [Babylon.js](https://www.babylonjs.com/) (v8.8.3)
- **Package Manager**: npm

## 📋 Requirements

- A modern web browser (Chrome, Firefox, Edge, or Safari).
- A local web server to serve the files (e.g., [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) for VS Code, WAMP, XAMPP, or `npx serve`).

## ⚙️ Setup & Run

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd fournitureDeMusculation3D
   ```

2. **Install dependencies** (Optional, as libraries are also pulled via CDN):
   ```bash
   npm install
   ```

3. **Serve the project**:
   - Since this is a static site, you can use any static file server.
   - Using Python: `python -m http.server 8000`
   - Using Node: `npx serve .`
   - Or simply open the directory in a WAMP/XAMPP `www` folder and access it via `localhost`.

4. **Access the app**:
   Open your browser at `http://localhost:8000` (or the port provided by your server).

## 🎮 Controls

- **Move Forward**: `Z` or `Up Arrow`
- **Move Backward**: `S` or `Down Arrow`
- **Move Left**: `Q` or `Left Arrow`
- **Move Right**: `D` or `Right Arrow`
- **Look Around**: Click and drag with the mouse.
- **Interact**: Click on the cubes to visit related product pages.

## 📁 Project Structure

```text
├── images/               # Texture assets and promotional images
├── js/
│   ├── demo.js           # Core Babylon.js scene logic and interactivity
│   └── dom.js            # DOM-related scripts
├── index.html            # Main entry point and layout
├── package.json          # Dependency definitions
└── README.md             # Project documentation
```

## 📜 Scripts

Currently, the project does not have custom build scripts in `package.json`.
- **TODO**: Add build/minify scripts if moving to a production-ready bundled setup.

## 🌐 Environment Variables

No environment variables are currently required for local development.

## 🧪 Tests

- **TODO**: No automated tests are currently implemented.
- **Manual Verification**: Verify scene loading, camera movement, and cube click actions in the browser console.

## 📄 License

- **TODO**: Add license information (e.g., MIT, Apache).
>>>>>>> e4346a6 (Initial commit)
