<div align="center"># Mini AI Streaming

# 🤖 Mini AI StreamingA small React + Vite frontend demonstrating streaming chat with tool call visualization.

[![React](https://img.shields.io/badge/React-18.2.0-61dafb?style=for-the-badge&logo=react&logoColor=white)](https://reactjs.org/)API base: https://intern-test-frontend-mbcr.onrender.com

[![Vite](https://img.shields.io/badge/Vite-5.0.0-646cff?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)

[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.3.0-38bdf8?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)Run locally (Windows PowerShell):

[![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](LICENSE)

```powershell

**A beautiful, real-time AI assistant with streaming chat and tool visualization**cd G:/Assignments/Genoshi_assignment/mini-ai-streaming

npm install

[🚀 Live Demo](#) • [📖 Documentation](#features) • [🛠️ Installation](#installation) • [🤝 Contributing](#contributing)npm run dev

```

</div>

Notes:

---

- POST /chat is used for streaming responses. The app reads the response body as a stream and expects newline-delimited JSON events matching the provided format.

## ✨ Features- GET /tools not yet integrated into UI; will fetch available tools and show metadata in a next step.

- 🎯 **Real-time Streaming** - Experience seamless AI conversations with live streaming responses
- 🛠️ **Tool Visualization** - Interactive panel showing available AI tools and their usage
- 🎨 **Modern UI** - Beautiful, responsive design built with Tailwind CSS and Radix UI
- ⚡ **Lightning Fast** - Powered by Vite for instant development and optimized builds
- 📱 **Mobile Responsive** - Works perfectly on all device sizes
- 🌙 **Dark Mode Ready** - Elegant design that adapts to user preferences

## 🎯 Tech Stack

<div align="center">

| Frontend   | Styling       | Tools                    | Development  |
| ---------- | ------------- | ------------------------ | ------------ |
| React 18   | Tailwind CSS  | Lucide Icons             | Vite         |
| JavaScript | Radix UI      | Day.js                   | PostCSS      |
| ES Modules | CSS Variables | Class Variance Authority | Autoprefixer |

</div>

## 🚀 Quick Start

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/Prakharsahu10/Genoshi_Assignment.git
   cd mini-ai-streaming
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start development server**

   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173` to see the app in action! 🎉

### Build for Production

```bash
npm run build
npm run preview
```

## 🏗️ Project Structure

```
mini-ai-streaming/
├── 📁 src/
│   ├── 📄 App.jsx              # Main application component
│   ├── 📄 main.jsx             # Application entry point
│   ├── 📄 styles.css           # Global styles
│   ├── 📁 components/
│   │   ├── 📄 Chat.jsx         # Chat interface component
│   │   ├── 📄 MessageList.jsx  # Message display component
│   │   ├── 📄 ToolsPanel.jsx   # Tools visualization panel
│   │   └── 📁 ui/              # Reusable UI components
│   │       ├── 📄 avatar.jsx
│   │       ├── 📄 badge.jsx
│   │       ├── 📄 button.jsx
│   │       ├── 📄 card.jsx
│   │       ├── 📄 input.jsx
│   │       └── 📄 scroll-area.jsx
│   └── 📁 lib/
│       └── 📄 utils.js         # Utility functions
├── 📄 package.json
├── 📄 vite.config.js
├── 📄 tailwind.config.js
└── 📄 postcss.config.js
```

## 🔧 API Integration

The application integrates with a streaming AI API:

- **Base URL**: `https://intern-test-frontend-mbcr.onrender.com`
- **Chat Endpoint**: `POST /chat` - Handles streaming chat responses
- **Tools Endpoint**: `GET /tools` - Fetches available AI tools (coming soon)

### API Response Format

The chat endpoint returns newline-delimited JSON events for real-time streaming:

```json
{"type": "message", "content": "Hello! How can I help you?"}
{"type": "tool_call", "tool": "search", "status": "executing"}
{"type": "tool_result", "tool": "search", "result": "..."}
```

## 🎨 Customization

### Themes

The app uses CSS custom properties for easy theming:

```css
:root {
  --primary: 222.2 84% 4.9%;
  --secondary: 210 40% 96%;
  --accent: 210 40% 94%;
  /* ... more variables */
}
```

### Components

All UI components are built with Radix UI primitives and can be easily customized:

```jsx
import { Button } from "./components/ui/button";

<Button variant="outline" size="lg">
  Custom Button
</Button>;
```

## 🧪 Development

### Available Scripts

| Command           | Description              |
| ----------------- | ------------------------ |
| `npm run dev`     | Start development server |
| `npm run build`   | Build for production     |
| `npm run preview` | Preview production build |

### Code Style

This project follows modern JavaScript/React best practices:

- ES6+ syntax with modules
- Functional components with hooks
- Tailwind for styling
- Component composition patterns

## 🤝 Contributing

We welcome contributions! Here's how you can help:

1. 🍴 Fork the repository
2. 🌟 Create a feature branch (`git checkout -b feature/amazing-feature`)
3. 💾 Commit your changes (`git commit -m 'Add amazing feature'`)
4. 📤 Push to the branch (`git push origin feature/amazing-feature`)
5. 🔄 Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built for the **Genoshi Assignment**
- Powered by [React](https://reactjs.org/) and [Vite](https://vitejs.dev/)
- UI components from [Radix UI](https://www.radix-ui.com/)
- Icons by [Lucide](https://lucide.dev/)

---

<div align="center">

**Made with ❤️ by [Prakharsahu10](https://github.com/Prakharsahu10)**

[⭐ Star this repo](https://github.com/Prakharsahu10/Genoshi_Assignment) • [🐛 Report Bug](https://github.com/Prakharsahu10/Genoshi_Assignment/issues) • [💡 Request Feature](https://github.com/Prakharsahu10/Genoshi_Assignment/issues)

</div>
