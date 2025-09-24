# Homework 4 | Assignment

### Purpose

This week you’ll build a Student Hub App with multiple screens: Home, Resources, and Profile. You’ll practice using React Navigation’s Tab Navigator and Stack Navigator.

### This app

This app has three bottom tab screens, along with stack navigation demonstrated on both the home and resources page.

### How to install

1. Clone this repo
2. run `npm install`
3. run `npm run start`
4. scan the QR code with your phone to open in expo go or use a web emulator.

### Learning Outcomes

- Set up React Navigation in an Expo app.
- Implement bottom tab navigation.
- Add a stack screen for details.
- Pass props between screens.

### Instructions

1. Create a new Expo project: Named Student-hub
2. Install React Navigation dependencies:

```
npm install @react-navigation/native
npm install react-native-screens react-native-safe-area-context
npm install @react-navigation/native-stack
npm install @react-navigation/bottom-tabs
expo install react-native-gesture-handler react-native-reanimated
```

3. Create a bottom tab navigator with three tabs:

   - Home
   - Resources
   - Profile

4. In Home screen, add a button to navigate to a Details screen (stack navigation).
5. Pass some data (e.g., resource name) from Resources → Details screen.
6. Your README file must fully describe what the app does, how to install everything I need, and how to run it on my phone.
7. Upload this to Github as a public repo.
8. Submit your GitHub repo link and at least one screenshot of the app running in Expo Go.(This link must work or you will receive a 0)
