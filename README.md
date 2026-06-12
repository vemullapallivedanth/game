# 🔍 AI Detective Agency

An interactive React mystery-solving game where players investigate crime scenes, analyze clues, and identify culprits using detective logic.

## Features

✨ **3 Complex Murder Mysteries** - With varying difficulty levels (Easy, Medium, Hard)
🔎 **Progressive Clue System** - Reveal clues strategically to gather evidence
👥 **Suspect Investigation** - Analyze motives, alibis, and connections
🎯 **Solution Verification** - Submit your deduction and check if you solved the case
📊 **Case Tracking** - Monitor solved cases and progression

## Mysteries Included

1. **The Museum Heist** (Easy) - A priceless diamond stolen from a high-security museum
2. **The Poisoned Dinner** (Medium) - A billionaire dies under mysterious circumstances at his exclusive party
3. **The Missing Heirloom** (Hard) - A centuries-old family ruby vanishes from a locked vault

## How to Play

1. **Select a Case** - Choose a mystery to investigate from the case selector
2. **Read the Scenario** - Understand the crime and initial details
3. **Reveal Clues** - Strategically reveal clues to build your case
4. **Analyze Suspects** - Study each suspect's motive and alibi
5. **Submit Your Solution** - Identify the culprit based on your investigation
6. **Verify Results** - Check if you correctly solved the mystery!

## Project Structure

```
src/
├── components/
│   ├── CaseSelector.jsx    # Main case selection interface
│   └── CaseDetail.jsx      # Detailed case investigation view
├── data/
│   └── cases.js            # All mystery data and clues
├── App.jsx                 # Main application component
├── App.css                 # Styling and theme
└── main.jsx                # Application entry point
```

## Technologies Used

- **React 18** - UI framework
- **Vite** - Lightning-fast build tool
- **CSS3** - Modern styling with gradients and animations

## Getting Started

```bash
# Start the development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The application will be available at `http://localhost:5173/`

## Game Strategy Tips

- 🔍 Read all clues carefully - details matter!
- 📝 Note down inconsistencies between alibis and evidence
- 💰 Consider financial motives and personal conflicts
- 🕐 Pay attention to timing and access to crime scenes
- 🧠 Use logic to eliminate suspects systematically

## Difficulty Levels

- **Easy**: 8 clues, straightforward solution path
- **Medium**: 10 clues, multiple red herrings
- **Hard**: 12 clues, complex conspiracies and motives

## Future Enhancements

- Multiplayer mode with competitive solving
- Custom case creation
- Difficulty ratings and leaderboard
- Hint system with penalty points
- Time-based challenges

---

**Made with ❤️ using React & Vite**

