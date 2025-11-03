# European Roulette Tracker

A mobile-responsive Progressive Web App (PWA) for tracking and predicting European roulette wheel patterns based on dealer behavior.

## Overview

This application helps users analyze dealer patterns in European roulette by collecting calibration data and making predictions about where the ball will land based on the dealer's starting position and spin direction.

## Features

### Core Functionality
- **Calibration Mode**: Collect 5 spins for each direction (left/right) to establish dealer patterns
- **Prediction Mode**: Predict landing numbers based on calibration data
- **Step Calculator**: Calculate steps between any two numbers on the wheel
- **Manual Adjustments**: Fine-tune predictions with +/- step adjustments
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
  - `NumberSelector`: Touch-friendly grid for selecting roulette numbers
  - `DirectionSelector`: Left/Right spin direction toggle
  - `CalibrationForm`: Data collection interface with progress tracking
  - `PredictionForm`: Prediction interface with starting position input
  - `StepCalculator`: Standalone tool for step calculations
  - `PredictionDisplay`: Shows predicted number with 3 left/right neighbors
  - `ResultsHeader`: Sticky header displaying average steps for each direction
- **Utils**: Roulette wheel calculations (steps, neighbors, number positions)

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
   - User collects 5 left-direction spins
   - User collects 5 right-direction spins
   - System calculates average steps for each direction
   - Results displayed in sticky header

2. **Making Predictions** (Predict Tab)
   - User selects dealer starting number
   - User selects spin direction
   - System predicts landing number based on averages
   - Display shows predicted number + 3 neighbors on each side
   - User can adjust prediction left/right

3. **Quick Step Calculation** (Calculator Tab)
   - User selects starting and landing numbers
   - System shows step count for both directions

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

- Initial MVP implementation (November 2025)
- Implemented complete calibration workflow
- Added prediction system with manual adjustments
- Created step calculator utility
- Integrated PWA manifest for installability
- Configured Material Design system with Roboto fonts
