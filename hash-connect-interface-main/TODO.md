# Code Structure Improvement Plan

## Tasks
- [ ] Create src/types/index.ts to define shared interfaces like Message
- [ ] Create src/components/Message.tsx to extract message rendering logic from Chat.tsx
- [ ] Create src/components/Layout.tsx to wrap Navbar and Footer around routes
- [ ] Create src/lib/constants.ts for hardcoded strings like user names and responses
- [ ] Create src/components/ErrorBoundary.tsx for better error handling
- [ ] Update App.tsx to use React.lazy for routes and wrap with Layout
- [ ] Update Chat.tsx to use Message component, types, and constants

## Followup Steps
- [ ] Run npm run dev to test the app
- [ ] Check for any TypeScript or linting errors
- [ ] Verify routing, chat functionality, and UI remain intact
