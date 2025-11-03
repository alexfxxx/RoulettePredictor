# European Roulette Tracker - Design Guidelines

## Design Approach

**Selected System:** Material Design with mobile-first optimization
**Rationale:** Utility-focused prediction tool requiring clear data hierarchy, touch-friendly interactions, and excellent mobile performance. Material Design provides robust patterns for data-dense applications with strong visual feedback.

## Core Design Principles

1. **Touch-First Interface:** All interactive elements sized for comfortable mobile use (minimum 44px touch targets)
2. **Data Clarity:** Information hierarchy prioritizes readability and quick comprehension
3. **Visual Confidence:** Design conveys reliability and precision - critical for a prediction tool
4. **Progressive Disclosure:** Show relevant interface elements based on app state (calibration vs prediction mode)

## Typography

**Font Family:** 
- Primary: 'Roboto' via Google Fonts for UI text
- Monospace: 'Roboto Mono' for numerical displays (step counts, predictions)

**Type Scale:**
- Hero Numbers (predictions): 48px, bold, monospace
- Section Headers: 24px, medium weight
- Data Labels: 16px, regular weight
- Input Labels: 14px, medium weight
- Helper Text: 12px, regular weight
- Button Text: 16px, medium weight, uppercase

## Layout System

**Spacing Primitives:** Tailwind units of 2, 4, 6, and 8
- Component padding: p-4 or p-6
- Section margins: mb-6 or mb-8
- Button spacing: gap-4
- Form field spacing: space-y-4

**Container Structure:**
- Maximum width: max-w-lg (optimized for mobile screens)
- Center alignment: mx-auto
- Screen padding: px-4
- Full-height viewport: min-h-screen

## Component Library

### Roulette Wheel Visualization
- Circular grid displaying European roulette sequence (0-36)
- Numbers arranged in authentic wheel order
- Touch-friendly number selection (tap to select)
- Visual highlight for selected start/end positions
- Clear differentiation between active and inactive states

### Results Display (Top Persistent Header)
**Layout:** Two-column split at screen top
- Left column: "Spin Left" results card
- Right column: "Spin Right" results card
- Each card displays: Direction label + Average steps (large monospace numbers)
- Sticky positioning: remains visible while scrolling
- Elevated appearance: subtle shadow to indicate importance

### Data Collection Forms
**Input Components:**
- Number selectors: Large touch buttons showing wheel numbers
- Direction selector: Toggle switch or segmented control (Left/Right)
- Landing number input: Grid-based number picker
- Progress indicator: Shows X of 5 spins collected per direction

**Form Layout:**
- Single-column vertical stack
- Clear section separation between input groups
- Immediate validation feedback
- Submit button: Full-width, high emphasis

### Prediction Display
**Layout Structure:**
- Central predicted number (X): Large, bold, monospace
- Three numbers left: Horizontal row with subtle visual separation
- Three numbers right: Horizontal row with subtle visual separation
- Visual flow: Left numbers → Predicted X → Right numbers
- Clear labels: "3 Left", "Prediction", "3 Right"

### Step Calculator Tool
- Compact form section
- Inputs: Starting number, landing number
- Output: Step count in large monospace display
- Calculate button: Prominent, medium emphasis

### Action Buttons
**Primary Actions:**
- Calibrate/Predict toggle: Full-width, high emphasis
- Calculate Prediction: Full-width, high emphasis
- Reset Calibration: Full-width, outlined (destructive action)

**Secondary Actions:**
- Adjust Left/Right: Icon buttons with +/- symbols
- Positioned adjacent to prediction display
- Medium size, outlined style

**Tertiary Actions:**
- Mode toggles (Calibration/Prediction/Calculator)
- Tab-style navigation at screen top

## Visual Hierarchy

**Z-Index Layers:**
1. Persistent results header (top)
2. Mode navigation tabs
3. Main content area
4. Background

**Card Elevation:**
- Results cards: Elevated (shadow-md)
- Form containers: Subtle elevation (shadow-sm)
- Prediction display: Pronounced elevation (shadow-lg)
- Buttons: No shadow (rely on background contrast)

## State Management Visualization

**App States:**
1. **Calibration Mode:** Show data collection forms, progress indicators
2. **Prediction Mode:** Show starting input + prediction results
3. **Calculator Mode:** Show step calculator tool

**Visual State Indicators:**
- Active mode: Highlighted tab/button
- Data collected: Progress bar or checkmarks
- Prediction ready: Enabled predict button
- Needs calibration: Disabled state with helper text

## Mobile Optimization

**Screen Organization:**
- Fixed header: Results display (always visible)
- Scrollable content: Forms and predictions
- Fixed footer: Primary action buttons
- Safe area padding: Account for mobile browser UI

**Touch Interactions:**
- All buttons: Minimum 44px × 44px
- Tap targets: 8px spacing between elements
- Swipe gestures: None (avoid conflicts with browser navigation)
- Long press: Not required

## Accessibility

**Color Independence:**
- Never rely solely on color to convey meaning
- Use icons + text labels together
- Sufficient contrast ratios (WCAG AA minimum)

**Interactive Feedback:**
- Visual feedback on all touch interactions
- Loading states for calculations
- Error states with clear messaging
- Success confirmation after data collection

## Images

No hero images required. This is a utility application where all visual elements serve functional purposes. The roulette wheel visualization itself is the primary visual element, implemented as an interactive component rather than a static image.

## Animations

**Minimal, Functional Only:**
- Smooth transitions between app modes (300ms ease)
- Button press feedback (subtle scale transform)
- Result display: Fade-in when prediction calculated
- No decorative or distracting animations