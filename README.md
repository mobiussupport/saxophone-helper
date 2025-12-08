# 🎷 Saxophone Practice Helper

A fun, interactive web app designed to help young musicians (especially 6th graders!) learn saxophone. Practice songs, find fingerings, and master your instrument with ease!

## ✨ Features

### 🏠 Home Screen
- Quick access to all features
- View your practice songs library
- Upload new music
- Access fingering charts and note finder

### 📊 Full Fingering Chart
- Complete visual guide to all saxophone fingerings
- Color-coded by difficulty (beginner to advanced)
- Interactive - click any note to see detailed fingering
- Audio playback for each note
- Practice tips for every note

### 🎵 Quick Note Finder
- Find any fingering instantly
- Visual staff notation
- Beginner-friendly notes highlighted
- Organized by note range (low, middle, high)
- One-tap audio playback

### 🎶 Practice Mode
- Interactive sheet music display
- Real-time note highlighting
- Detailed fingering diagrams for current note
- Playback controls:
  - Adjustable speed (slow, normal, fast)
  - Loop mode for repetitive practice
  - Step through notes one at a time
  - Preview upcoming notes
- Progress tracking

### ⚙️ Settings
- Choose saxophone type (Alto, Tenor, Soprano, Baritone)
- Adjust volume and tone quality
- Customize display options
- View practice statistics and streaks
- Access help and tutorials

## 🎯 Design Principles

✅ **Kid-Friendly:** Big buttons, simple language, encouraging messages
✅ **Visual Learning:** Color-coded fingerings, highlighted notes, emoji icons
✅ **Mobile-First:** Works perfectly on phones, tablets, and computers
✅ **Self-Explanatory:** Intuitive interface - no instruction manual needed
✅ **Encouraging:** Positive feedback, progress tracking, achievement celebrations

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone <your-repo-url>
   cd saxophone-helper
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The production-ready files will be in the `dist` folder.

### Preview Production Build

```bash
npm run preview
```

## 🌐 Deployment Options

### Option 1: Vercel (Recommended - FREE)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "Import Project"
4. Select your GitHub repository
5. Vercel auto-detects Vite and deploys!
6. Your app is live at: `your-project.vercel.app`

### Option 2: Netlify (FREE)

1. Push your code to GitHub
2. Go to [netlify.com](https://netlify.com)
3. Click "Add new site" → "Import an existing project"
4. Connect to GitHub and select your repo
5. Build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
6. Click "Deploy" - your app is live!

### Option 3: GitHub Pages (FREE)

1. Install gh-pages:
   ```bash
   npm install --save-dev gh-pages
   ```

2. Add to package.json scripts:
   ```json
   "homepage": "https://yourusername.github.io/saxophone-helper",
   "predeploy": "npm run build",
   "deploy": "gh-pages -d dist"
   ```

3. Deploy:
   ```bash
   npm run deploy
   ```

## 🛠️ Tech Stack

- **React** - UI framework
- **Vite** - Build tool (super fast!)
- **Tailwind CSS** - Styling
- **React Router** - Navigation
- **Vexflow** - Musical notation (ready to integrate)
- **Tone.js** - Audio playback (ready to integrate)

## 📱 Mobile PWA (Coming Soon)

The app can be installed as a Progressive Web App (PWA) on phones and tablets:
- Works offline
- Looks like a native app
- Launches from home screen
- No app store needed!

## 🎓 Educational Benefits

This app helps students:
- **Learn to read music** - Visual staff notation
- **Master fingerings** - Interactive diagrams
- **Practice effectively** - Speed control, looping
- **Track progress** - Stats and achievements
- **Build confidence** - Encouraging, positive reinforcement
- **Practice independently** - Self-explanatory interface

## 🔮 Future Enhancements

- [ ] Audio recording and playback
- [ ] Upload your own sheet music (camera/file)
- [ ] More songs and exercises
- [ ] Multiplayer practice challenges
- [ ] Teacher dashboard for tracking student progress
- [ ] Integration with school band programs
- [ ] Gamification (badges, levels, rewards)
- [ ] Video tutorials
- [ ] Metronome integration
- [ ] Tuner functionality

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the MIT License.

## 💖 Made with Love

Built for young musicians who are learning to play saxophone. Whether you're in 6th grade band or just starting out, this app is designed to make practice fun and effective!

---

**Questions or feedback?** Open an issue on GitHub!

🎷 Happy practicing! 🎶
