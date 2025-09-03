# React Native Machine Coding Assignment

## Overview

This repository contains a machine coding assignment designed for React Native developer interviews in India. The assignment tests candidates' ability to build a two-screen mobile application with progressive form inputs, validation, and navigation.

## Assignment Description

### 🎯 Objective

Build a React Native application with two screens:

1. **User Information Form** - Collect user details with progressive field revelation
2. **Feedback/Confirmation Screen** - Display collected information

### 📱 Screen 1: User Information Form (Progressive Form)

Create a form with the following input components that appear progressively:

- **Name**: Text input for full name (minimum 4 characters)
  - Only when valid → Phone field appears
- **Phone Number**: Text input for 10-digit Indian mobile number (starting with 6-9)
  - Only when valid → State dropdown appears
- **State**: Dropdown/selector for Karnataka and Maharashtra
  - Only when selected → City dropdown appears with relevant cities
- **City**: Dropdown/selector for cities in the selected state
  - Only when selected → Next button appears
- **Next Button**: Navigate to the confirmation screen (only visible when all fields are valid)

### 📋 Screen 2: Feedback Page

Display the collected information in a clean, organized manner:

- Show all submitted data
- Provide confirmation message
- Allow user to go back and edit information
- Include a final submit button

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- React Native development environment
- iOS Simulator or Android Emulator (or physical device)

### Setup Instructions

1. Clone this repository
2. Open the `index.html` file in a web browser to view the UI prototype
3. Create a new React Native project using your preferred method:

   ```bash
   # Using Expo CLI
   npx create-expo-app UserInfoApp

   # Using React Native CLI
   npx react-native init UserInfoApp
   ```

## 📋 Technical Requirements

### Core Features

- [ ] React Native navigation between screens
- [ ] Progressive form field revelation based on validation
- [ ] Real-time form validation for all inputs
- [ ] State management for form data
- [ ] Responsive UI design
- [ ] Error handling and user feedback
- [ ] India-specific validation rules

### UI/UX Requirements

- [ ] Clean, modern interface
- [ ] Progressive form fields (only show next field when previous is valid)
- [ ] Real-time validation feedback
- [ ] Proper input types and validation
- [ ] Loading states and feedback
- [ ] Intuitive navigation flow
- [ ] Mobile-optimized design

### Technical Stack

- React Native (latest stable version)
- React Navigation for screen transitions
- Form handling (Context API, useState, or form library)
- Input validation library (optional)

## ⏱️ Time Allocation

- **Total Time**: 90 minutes
- **Planning & Setup**: 10 minutes
- **Implementation**: 70 minutes
- **Testing & Polish**: 10 minutes

## 📊 Evaluation Criteria

| Criteria                        | Weight | Description                                                              |
| ------------------------------- | ------ | ------------------------------------------------------------------------ |
| **Code Quality**                | 25%    | Clean, readable code with proper structure and naming conventions        |
| **Functionality**               | 30%    | All features working correctly with proper validation and error handling |
| **UI/UX**                       | 25%    | Intuitive interface, good user experience, and responsive design         |
| **React Native Best Practices** | 20%    | Proper use of React Native components, navigation, and state management  |

## 🎨 Design Reference

### Visual Prototype

Open `index.html` in your browser to see the expected UI design. The prototype includes:

- Mobile mockup designs
- Form layout and styling
- Navigation flow
- Feedback screen design

### Key Design Elements

- Modern, clean interface
- Consistent spacing and typography
- Intuitive form layout
- Clear visual hierarchy
- Responsive design principles

## 📝 Implementation Steps

### Step 1: Project Setup

1. Create a new React Native project
2. Install required dependencies (React Navigation, etc.)
3. Set up basic project structure

### Step 2: Screen 1 Implementation

1. Create the user information form
2. Implement all four input fields
3. Add form validation
4. Style the form components

### Step 3: Navigation Setup

1. Install and configure React Navigation
2. Set up stack navigator
3. Implement navigation between screens

### Step 4: Screen 2 Implementation

1. Create the feedback/confirmation screen
2. Display collected information
3. Add edit functionality
4. Implement final submission

### Step 5: Polish & Testing

1. Test all functionality
2. Add error handling
3. Improve UI/UX
4. Ensure smooth navigation

## 🔍 Validation Requirements

### Form Validation (India-Specific)

- **Name**: Required, minimum 4 characters
- **Phone**: Required, exactly 10 digits, must start with 6, 7, 8, or 9 (Indian mobile format)
- **State**: Required, must select from Karnataka or Maharashtra
- **City**: Required, must select from cities in the chosen state

### Progressive Form Behavior

1. **Name Field**: Always visible
   - Shows phone field only when name ≥ 4 characters
2. **Phone Field**: Appears after valid name
   - Shows state dropdown only when phone is 10 digits starting with 6-9
3. **State Field**: Appears after valid phone
   - Shows city dropdown only when state is selected
   - City dropdown is populated with relevant cities for the selected state
4. **City Field**: Appears after state selection
   - Shows Next button only when city is selected

### Error Handling

- Display validation errors clearly
- Prevent navigation with invalid data
- Provide user-friendly error messages
- Handle edge cases gracefully

## 📱 Platform Considerations

### iOS

- Follow iOS Human Interface Guidelines
- Use appropriate iOS-specific components
- Test on iOS Simulator

### Android

- Follow Material Design principles
- Use appropriate Android-specific components
- Test on Android Emulator

## 🎯 Bonus Points

- Implement smooth animations for progressive field revelation
- Add phone number formatting (e.g., 98765 43210)
- Add loading states and transitions
- Include accessibility features
- Implement proper error boundaries
- Add unit tests for validation logic
- Use TypeScript
- Add haptic feedback for form interactions
- Implement form field auto-focus

## 📞 Support

If you have any questions about the assignment, please reach out to the interview team.

## 🏆 Success Criteria

A successful implementation should:

- ✅ Have both screens working correctly
- ✅ Implement progressive form field revelation
- ✅ Include proper India-specific form validation
- ✅ Show real-time validation feedback
- ✅ Have smooth navigation between screens
- ✅ Display collected data accurately
- ✅ Have a clean, professional UI
- ✅ Follow React Native best practices
- ✅ Be ready for production deployment

---

**Good luck with your implementation!** 🚀
