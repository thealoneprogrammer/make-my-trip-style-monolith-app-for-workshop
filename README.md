# MakeMyTrip-Style Monolithic Application

> **⚠️ Educational Project Warning**: This application is **intentionally built with anti-patterns** to demonstrate common scaling problems in enterprise applications before introducing Micro Frontends.

## 🎯 Project Purpose

This project simulates a travel booking application (like MakeMyTrip) built as a **monolithic frontend** to demonstrate:
- Performance issues with global state management
- Tight coupling between modules
- Deployment challenges
- Bundle size problems
- Team collaboration bottlenecks

## 📦 Tech Stack

- **React 18** - UI library
- **Vite** - Build tool
- **React Context** - Global state management (intentionally overused)
- **CSS** - Minimal styling (no external UI libraries)

## 🏗️ Project Structure

```
src/
├── App.jsx                    # Main app component with all imports
├── App.css                    # Global styles
├── main.jsx                   # Entry point
├── index.css                  # Reset styles
├── context/
│   └── GlobalContext.jsx      # MASSIVE global context (anti-pattern)
├── flights/
│   └── Flights.jsx            # Flight booking feature
├── hotels/
│   └── Hotels.jsx             # Hotel booking feature
├── trains/
│   └── Trains.jsx             # Train booking feature
├── cabs/
│   └── Cabs.jsx               # Cab booking feature
├── offers/
│   └── Offers.jsx             # Offers & discounts feature
└── shared/
    ├── Button.jsx             # Shared button component
    ├── Card.jsx               # Shared card component
    └── SearchBar.jsx          # Shared search bar component
```

## 🚀 Getting Started

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### Open the App

After running `npm run dev`, open your browser to `http://localhost:5173`

## 🔴 Intentional Problems Demonstrated

### 1. **Global State Chaos**
- Single massive `GlobalContext` with ALL application state
- Changing ANY state causes ENTIRE app to re-render
- No state isolation between features

**Evidence**: Open browser console and switch tabs - you'll see ALL components re-rendering:
```
✈️ Flights Component Rendered
🏨 Hotels Component Rendered
🚂 Trains Component Rendered
🚕 Cabs Component Rendered
🎁 Offers Component Rendered
```

### 2. **No Code Splitting**
- All features imported directly in `App.jsx`
- Single massive bundle
- User downloads code for ALL features even if they only use one
- No lazy loading or dynamic imports

### 3. **Tight Coupling**
- All features depend on the same global context
- Shared components re-render unnecessarily
- One broken feature can break the entire app

### 4. **Deployment Bottlenecks**
- All teams must coordinate deployments
- Can't deploy features independently
- One team's bug blocks everyone

### 5. **No Feature Isolation**
- Features share the same runtime
- Memory leaks in one feature affect all
- Can't A/B test features independently

### 6. **Bundle Size Issues**
- Everything loads at once
- No tree shaking per feature
- Poor initial load performance

## 🎮 Features

### ✈️ Flights
- Search flights by origin, destination, date
- View available flights
- Add to cart

### 🏨 Hotels
- Search hotels by city and rating
- View hotel amenities
- Book rooms

### 🚂 Trains
- Search trains between stations
- Select class (AC 1st, AC 2nd, etc.)
- Book tickets

### 🚕 Cabs
- Book cabs for local travel
- Choose cab type (Sedan, SUV, Luxury)
- Real-time pricing

### 🎁 Offers
- View special discounts
- Apply promo codes
- Combo deals

## 🔍 How to Observe the Problems

### Monitor Re-renders
1. Open browser DevTools Console
2. Switch between tabs (Flights → Hotels → Trains)
3. Notice ALL components log "Rendered" even inactive ones
4. Change search filters - watch everything re-render

### Test Global State Issues
1. Add items to cart from different features
2. Notice how cart updates cause full app re-renders
3. Toggle theme - watch entire app re-render
4. Login/Logout - everything re-renders

### Performance Issues
1. Open React DevTools Profiler
2. Record a session while switching tabs
3. See the massive re-render cycles
4. Check bundle size in production build

## 📊 Console Logs Explained

Each component logs when it renders:

```javascript
console.log('✈️ Flights Component Rendered');    // Flights feature
console.log('🏨 Hotels Component Rendered');     // Hotels feature
console.log('🚂 Trains Component Rendered');     // Trains feature
console.log('🚕 Cabs Component Rendered');       // Cabs feature
console.log('🎁 Offers Component Rendered');     // Offers feature
console.log('🏠 App Component Rendered');        // Main app
console.log('🔘 Button component rendered');    // Shared button
console.log('📇 Card component rendered');      // Shared card
```

**Expected Behavior**: When you switch tabs, you'll see logs for ALL components, not just the active one.

## 🎓 Learning Outcomes

After working with this monolith, you'll understand:

1. **Why Micro Frontends exist** - to solve these exact problems
2. **State management complexity** at scale
3. **Bundle optimization** needs
4. **Team autonomy** requirements
5. **Deployment independence** importance

## 🔄 Next Steps (Future)

This monolith serves as the "before" picture. The next iteration would:

- [ ] Split into independent Micro Frontends
- [ ] Implement Module Federation
- [ ] Add per-feature state management
- [ ] Enable independent deployments
- [ ] Implement lazy loading
- [ ] Add feature-level isolation

## 📝 Key Anti-Patterns Used

| Anti-Pattern | Implementation | Problem |
|--------------|----------------|---------|
| **Massive Global Context** | All state in one context | Everything re-renders |
| **No Code Splitting** | All imports in App.jsx | Large bundle size |
| **Tight Coupling** | Shared context everywhere | Can't work independently |
| **Synchronous Loading** | No lazy loading | Poor initial load |
| **Monolithic Deployment** | Single build output | Must deploy together |

## 🤝 Contributing

This is an educational project. If you want to contribute:
- Add more anti-patterns to demonstrate
- Improve documentation
- Add more features to increase the monolith's complexity
- Create comparison branch with Micro Frontend solution

## 📄 License

MIT License - Feel free to use for educational purposes

## 👨‍💻 Author

Built as a teaching tool to demonstrate monolithic frontend challenges before introducing Micro Frontend architecture.

---

**Remember**: This codebase is intentionally flawed. In a real project, you would:
- Use proper state management (Redux, Zustand, Jotai)
- Implement code splitting with React.lazy()
- Use Micro Frontends for large teams
- Optimize bundle size
- Implement proper caching strategies
