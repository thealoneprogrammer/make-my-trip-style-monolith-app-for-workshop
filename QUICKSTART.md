# 🚀 Quick Start Guide

## Run the Application

```bash
npm run dev
```

Then open: http://localhost:5173

## 🧪 Test the Monolithic Problems

### 1. Watch Re-renders in Action
1. Open Browser Console (F12)
2. Click on different tabs: Flights → Hotels → Trains
3. **Observe**: ALL components re-render even if not displayed!

### 2. Test Global State Issues
1. Type in any search field
2. **Observe**: Console shows ALL features re-rendering
3. Toggle theme (🌙/☀️ button)
4. **Observe**: Entire app re-renders

### 3. Test Cart Functionality
1. Book a flight (click "Book Now")
2. Switch to Hotels tab
3. Book a hotel
4. **Observe**: Cart sidebar appears on right
5. **Notice**: Each booking causes full app re-render

### 4. Check Bundle Size
```bash
npm run build
```

**Observe**: Single large bundle with all features (no code splitting)

## 🔴 Problems You'll See

### Console Output When Switching Tabs:
```
🔄 Switching tab to hotels - causes FULL APP re-render
🏠 App Component Rendered
✈️ Flights Component Rendered    ← Not even displayed!
🏨 Hotels Component Rendered      ← This is the active one
🚂 Trains Component Rendered      ← Not displayed!
🚕 Cabs Component Rendered        ← Not displayed!
🎁 Offers Component Rendered      ← Not displayed!
🔘 Button component rendered (multiple times)
```

### Every State Change Logs:
- `🛒 Adding to cart - causes global re-render`
- `🔍 Updating search filters - causes global re-render`
- `🎨 Toggling theme - causes global re-render`

## 📊 Performance Check

### React DevTools Profiler
1. Install React DevTools browser extension
2. Open Profiler tab
3. Click "Record"
4. Switch between tabs
5. Stop recording
6. **See**: Massive component tree re-rendering

## 🎯 Key Observations

| Action | Expected | Actual (Monolith) |
|--------|----------|-------------------|
| Switch to Flights | Only Flights renders | ALL features render |
| Add to cart | Only cart updates | Entire app re-renders |
| Type in search | Only search bar updates | Global state → all re-render |
| Toggle theme | UI theme changes | Everything re-renders |

## 💡 This is intentional!

These problems demonstrate why large applications need:
- ✅ Micro Frontends
- ✅ Proper state management
- ✅ Code splitting
- ✅ Feature isolation
- ✅ Independent deployments

## 🎓 Next: Learn Micro Frontends

After experiencing these issues, you're ready to learn how Micro Frontends solve them!
