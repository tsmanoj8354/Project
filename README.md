# Executive Portfolio & AI Concierge

An interactive, high-craft editorial portfolio web application featuring dynamic project showcases, an interactive resume generator, customizable profile editing, and an AI Recruiter Concierge powered by Google Gemini 3.6.

---

## 🚀 Quick Start in VS Code

### 1. Download & Open in VS Code
1. Export or download this project from AI Studio (via **Settings > Export** or **ZIP**).
2. Open **VS Code** (`code .` or `File > Open Folder...`).

### 2. Install Dependencies
Open the VS Code Terminal (`Ctrl+\`` or `Terminal > New Terminal`) and run:
```bash
npm install
```

### 3. Environment Setup
Create a `.env` file in the root folder by copying `.env.example`:
```bash
cp .env.example .env
```
Add your Google Gemini API key inside `.env`:
```env
GEMINI_API_KEY=your_actual_gemini_api_key_here
```

### 4. Run Development Server
```bash
npm run dev
```
Open your browser at `http://localhost:3000`.

---

## 📦 Push Project to GitHub using VS Code

### Option A: Using VS Code Interface (Easiest)
1. Open the **Source Control** tab on the left sidebar (`Ctrl+Shift+G` or `Cmd+Shift+G`).
2. Click **Publish to GitHub**.
3. Choose whether to make it **Public** or **Private**.
4. Select all files and confirm — VS Code will automatically create the GitHub repository and push your code!

### Option B: Using VS Code Terminal (Git CLI)
1. Create a new empty repository on [GitHub.com](https://github.com/new).
2. In your VS Code Terminal, run:
```bash
git init
git add .
git commit -m "Initial commit: Editorial Portfolio"
git branch -M main
git remote add origin https://github.com/YOUR_GITHUB_USERNAME/YOUR_REPO_NAME.git
git push -u origin main
```

---

## 🌐 Deploying to Hosting Platforms

### Deploying to Render / Railway / Cloud Run (Fullstack Node.js + Express + Vite)
Because this project includes a server-side Gemini API proxy (`server.ts`), it runs best as a fullstack app:

1. Connect your GitHub repository to **Render.com** or **Railway.app**.
2. Set the build and start configuration:
   - **Build Command**: `npm run build`
   - **Start Command**: `npm start`
   - **Environment Variables**: Add `GEMINI_API_KEY`.

---

## 🛠 Tech Stack
- **Frontend**: React 19, TypeScript, Tailwind CSS 4, Lucide Icons, Motion
- **Backend**: Express.js, `@google/genai` (Gemini 3.6 Flash)
- **Build Tool**: Vite 6, esbuild, tsx
