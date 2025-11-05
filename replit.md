# European Roulette Tracker

A mobile-responsive Progressive Web App (PWA) for tracking and predicting European roulette wheel patterns based on dealer behavior.

## Overview

This application helps users analyze dealer patterns in European roulette by collecting calibration data and making predictions about where the ball will land based on the dealer's starting position and spin direction.

## Features

### Core Functionality
- **Calibration Mode**: Collect 5 spins for each direction (left/right) to establish dealer patterns
  - Text input for quick number entry (0-36)
  - Toggle buttons to select spin direction (Left/Right)
  - Supports partial calibration (can save with just one direction)
- **Prediction Mode**: Predict landing numbers based on calibration data
  - Visual roulette wheel display showing predicted number and neighbors
  - Interactive wheel highlights 7 numbers (predicted + 3 left + 3 right)
  - Color-coded pockets (red/black/green) with gold ring on predicted number
- **Step Calculator**: Calculate steps between any two numbers on the wheel
  - Text input for number entry
  - Direction toggle to select calculation direction
  - Shows result for selected direction only
- **Manual Adjustments**: Fine-tune predictions with +/- step adjustments
  - Wheel visualization updates in real-time
- **Reset Functionality**: Clear all calibration data when dealer changes

### Technical Features
- Progressive Web App (PWA) with offline support via localStorage
- Mobile-first responsive design optimized for touch interactions
- Material Design approach with Roboto fonts
- Real-time average calculation and display
- Persistent results header showing calibration averages
- European roulette wheel sequence (37 numbers: 0-36)

## Project Structure

### Frontend (`client/`)
- **Pages**: Home page with tabbed navigation (Calibrate, Predict, Calculator)
- **Components**:
  - `CalibrationForm`: Data collection with text inputs and direction toggle buttons
  - `PredictionForm`: Prediction interface with text input for starting position
  - `StepCalculator`: Standalone calculator with text inputs and direction toggle
  - `PredictionDisplay`: Shows predicted number with 3 left/right neighbors and wheel visualization
  - `RouletteWheelDisplay`: SVG-based European roulette wheel with highlighted numbers
  - `ResultsHeader`: Sticky header displaying average steps for each direction
- **Utils**: Roulette wheel calculations (steps, neighbors, number positions, colors)

### Backend (`server/`)
- In-memory storage for calibration data
- API endpoints for saving/retrieving calibration (optional - app works offline)
- Prediction and step calculation endpoints

### Data Schema (`shared/`)
- `SpinData`: Individual spin record (starting number, direction, landing number, steps)
- `CalibrationData`: Complete calibration with 5 spins per direction + averages
- `PredictionResult`: Predicted number with neighboring numbers
- `EUROPEAN_ROULETTE_SEQUENCE`: Official wheel order

## User Journey

1. **Initial Calibration** (Calibrate Tab)
   - User types dealer starting number (0-36)
   - User clicks direction button (Spin Left or Spin Right)
   - User types landing number (0-36)
   - User clicks "Add Spin Data"
   - Repeat 5 times per direction (or partial with just one direction)
   - System calculates average steps for each direction
   - Results displayed in sticky header
   - User clicks "Save Calibration"

2. **Making Predictions** (Predict Tab)
   - User types dealer starting number
   - User selects spin direction (Left/Right buttons)
   - System predicts landing number based on averages
   - Visual wheel displays predicted number + 3 neighbors on each side
   - Predicted number highlighted with gold ring
   - Labels show "X = [number]", "Left 3 numbers: [list]", "Right 3 numbers: [list]"
   - User can adjust prediction left/right
   - Wheel updates in real-time with adjustments

3. **Quick Step Calculation** (Calculator Tab)
   - User types starting number
   - User types landing number  
   - User selects direction (Spin Left or Spin Right)
   - System shows step count for selected direction only

4. **Reset/Recalibration**
   - User clicks reset button when dealer changes
   - All calibration data cleared
   - Returns to calibration mode

## Design System

### Colors
- Primary: Blue (#1976D2) for interactive elements
- Roulette colors: Red, Black, Green for number display
- Background: Light gray (#fafafa) / Dark (#14141a) for dark mode
- Cards: Subtle elevation with shadows

### Typography
- Roboto: UI text and labels
- Roboto Mono: Numerical displays (steps, predictions)
- Type scale: 12px-48px with proper hierarchy

### Spacing
- Touch targets: Minimum 44px
- Component padding: 16px-24px
- Grid gaps: 8px-16px

### Interactions
- Hover elevation on all buttons/cards
- Active state feedback on touch
- Smooth transitions (300ms)
- Progress indicators during data collection

## Offline Functionality

The app stores all calibration data in `localStorage` with the key `roulette-calibration`. This enables:
- Offline usage after initial load
- Data persistence across sessions
- No server dependency for core functionality

## Recent Changes

### November 2025 - Visual Wheel & UX Improvements
- Added **RouletteWheelDisplay**: SVG-based European roulette wheel visualization
  - Displays all 37 numbers in circular layout
  - Highlights predicted number with gold ring
  - Highlights 3 left and 3 right neighbors
  - Color-coded pockets (red/black/green)
  - Real-time updates with manual adjustments
- Replaced NumberSelector grids with **text inputs** for faster number entry
  - CalibrationForm: Text inputs for starting/landing numbers
  - StepCalculator: Text inputs for starting/landing numbers
- Added **direction toggle buttons** (Spin Left/Spin Right) with rotation icons
  - CalibrationForm: Select direction per spin
  - StepCalculator: Select direction for calculation
  - Shows only selected direction's result
- Improved **partial calibration support**: Can save with just left OR right direction data

### Initial Release
- Initial MVP implementation (November 2025)
- Implemented complete calibration workflow
- Added prediction system with manual adjustments
- Created step calculator utility
- Integrated PWA manifest for installability
- Configured Material Design system with Roboto fonts
