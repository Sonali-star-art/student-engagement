# DermaAI Mobile - Documentation Index

Welcome to the complete React Native conversion of DermaAI! This index helps you navigate all available documentation.

## Quick Navigation

### For Getting Started (New Users)
1. **START HERE** → [BUILD_SUMMARY.md](./BUILD_SUMMARY.md)
   - Project completion status
   - What was built
   - Feature checklist

2. **THEN** → [INSTALLATION.md](./INSTALLATION.md)
   - Step-by-step setup guide
   - Prerequisites
   - Running on device

3. **EXPLORE** → [README.md](./README.md)
   - Feature overview
   - Project structure
   - Usage examples

### For Developers
1. **Architecture** → [PROJECT_STRUCTURE.md](./PROJECT_STRUCTURE.md)
   - Complete file structure
   - Component breakdown
   - Data flow diagrams

2. **Configuration** → [app.json](./app.json) & [tsconfig.json](./tsconfig.json)
   - Expo configuration
   - TypeScript setup

3. **Code** → [src/](./src/)
   - Navigation, screens, components, services

## Documentation Files

### Build & Setup
| File | Size | Purpose |
|------|------|---------|
| [BUILD_SUMMARY.md](./BUILD_SUMMARY.md) | 387 lines | Project completion overview |
| [INSTALLATION.md](./INSTALLATION.md) | 362 lines | Setup & troubleshooting guide |
| [README.md](./README.md) | 320 lines | Features & usage guide |
| [PROJECT_STRUCTURE.md](./PROJECT_STRUCTURE.md) | 380 lines | Architecture & file breakdown |
| [DOCS_INDEX.md](./DOCS_INDEX.md) | This file | Documentation navigation |

### Configuration Files
| File | Purpose |
|------|---------|
| [package.json](./package.json) | Dependencies & scripts |
| [app.json](./app.json) | Expo app configuration |
| [tsconfig.json](./tsconfig.json) | TypeScript settings |
| [babel.config.js](./babel.config.js) | Babel transpilation |

## Reading Guide by Role

### Project Manager / Product Owner
**Read in this order:**
1. BUILD_SUMMARY.md - See what was completed
2. README.md (Features section) - Understand capabilities
3. PROJECT_STRUCTURE.md (Features section) - See what users can do

### Developer (Setting Up)
**Read in this order:**
1. INSTALLATION.md - Complete setup
2. README.md - Understand tech stack
3. PROJECT_STRUCTURE.md - Understand architecture
4. Explore src/ folder - Understand code

### Senior Developer / Architect
**Read in this order:**
1. PROJECT_STRUCTURE.md - Understand architecture
2. src/navigation/ - Navigation design
3. src/context/ - State management
4. src/services/ - Business logic
5. Code files - Review implementation

### DevOps / Deployment
**Read in this order:**
1. INSTALLATION.md - Understand setup
2. app.json - Expo configuration
3. BUILD_SUMMARY.md (Deployment section) - Build instructions
4. package.json - Dependency management

## Feature Documentation

### Authentication
- **File**: `src/screens/auth/`
- **Doc**: [README.md - Features](./README.md#features)
- **Context**: `src/context/AuthContext.tsx`

### Skin Analysis
- **File**: `src/screens/main/AnalyzeScreen.tsx`
- **Services**: `src/services/`
- **Doc**: [README.md - Skin Analysis](./README.md#3-skin-analysis)

### Recommendations
- **File**: `src/screens/main/RecommendationsScreen.tsx`
- **Services**: `src/services/recommendationEngine.ts`
- **Doc**: [README.md - Recommendations](./README.md#4-personalized-recommendations)

### Dermatologist Finder
- **File**: `src/screens/main/DermatologistsScreen.tsx`
- **Doc**: [README.md - Dermatologist Finder](./README.md#5-dermatologist-finder)

### Dashboard
- **File**: `src/screens/main/DashboardScreen.tsx`
- **Context**: `src/context/AppContext.tsx`
- **Doc**: [README.md - Dashboard](./README.md#6-user-dashboard)

## Component Documentation

### UI Components
- **Location**: `src/components/ui/`
- **Files**: Button, Card, Input, Select
- **Doc**: [README.md - Component Usage](./README.md#component-usage-examples)

### Context Providers
- **Location**: `src/context/`
- **Files**: AuthContext.tsx, AppContext.tsx
- **Doc**: [PROJECT_STRUCTURE.md - State Management](./PROJECT_STRUCTURE.md#state-management)

## Service Documentation

### Ingredients Service
- **File**: `src/services/ingredients.ts`
- **Purpose**: 10+ ingredient database with filtering
- **Doc**: [PROJECT_STRUCTURE.md - Services](./PROJECT_STRUCTURE.md#services-312-lines-total)

### Recommendation Engine
- **File**: `src/services/recommendationEngine.ts`
- **Purpose**: Ingredient and routine recommendations
- **Doc**: [PROJECT_STRUCTURE.md - Services](./PROJECT_STRUCTURE.md#services-312-lines-total)

### Storage Service
- **File**: `src/services/storage.ts`
- **Purpose**: AsyncStorage persistence utilities
- **Doc**: [PROJECT_STRUCTURE.md - Data Persistence](./PROJECT_STRUCTURE.md#data-persistence)

## Screen Documentation

### Auth Screens
| Screen | Lines | Purpose |
|--------|-------|---------|
| OnboardingScreen | 130 | App introduction & features |
| LoginScreen | 144 | User authentication |
| SignUpScreen | 178 | User registration |

### Main Screens
| Screen | Lines | Purpose |
|--------|-------|---------|
| HomeScreen | 241 | Dashboard & quick actions |
| QuestionnaireScreen | 380 | 4-step profile setup |
| AnalyzeScreen | 304 | Camera & photo analysis |
| RecommendationsScreen | 286 | Ingredients/routine/ayurveda |
| DermatologistsScreen | 260 | Doctor search & filtering |
| DashboardScreen | 338 | User profile & history |

## Navigation Structure

### Visual Map
```
App.tsx
  └── RootNavigator
      ├── AuthNavigator (before login)
      │   ├── OnboardingScreen
      │   ├── LoginScreen
      │   └── SignUpScreen
      │
      └── MainNavigator (after login)
          └── Bottom Tabs (5 tabs)
              ├── Home Stack
              ├── Analyze Stack
              ├── Recommendations Stack
              ├── Dermatologists Stack
              └── Dashboard Stack
```

**See**: [PROJECT_STRUCTURE.md - Navigation](./PROJECT_STRUCTURE.md#navigation-structure)

## Color & Design System

### Colors
- **Primary**: #6B5FD9 (Purple)
- **Secondary**: #30B0C0 (Teal)
- **Accent**: #FF9500 (Orange)

**Full guide**: [PROJECT_STRUCTURE.md - Color System](./PROJECT_STRUCTURE.md#color-system)

### Typography
- **Font**: Geist (Regular, Bold)
- **Sizes**: 12px - 28px

**Full guide**: [PROJECT_STRUCTURE.md - Typography](./PROJECT_STRUCTURE.md#typography)

## Development Workflow

### Making Changes
1. Edit files in `src/`
2. Changes auto-reload in Expo
3. Check terminal for errors
4. Test on device/emulator

**See**: [INSTALLATION.md - Development Workflow](./INSTALLATION.md#development-workflow)

### Adding New Features
1. **New Screen**: Add to `src/screens/main/`
2. **New Component**: Add to `src/components/ui/`
3. **New Service**: Add to `src/services/`
4. **New Context**: Add to `src/context/`

**See**: [PROJECT_STRUCTURE.md - Future Extensibility](./PROJECT_STRUCTURE.md#future-extensibility)

## Troubleshooting Guide

### Common Issues
| Issue | Solution |
|-------|----------|
| `expo: command not found` | `npm install -g expo-cli` |
| Dependencies not installing | `rm -rf node_modules && npm install` |
| Port 19002 in use | `expo start --port 19003` |
| Camera not working | Check app.json permissions |
| AsyncStorage not persisting | Clear cache with `npm start -- --clear` |

**Full guide**: [INSTALLATION.md - Troubleshooting](./INSTALLATION.md#troubleshooting)

## Code Examples

### Using Auth Context
```tsx
import { useAuth } from '@/context/AuthContext';

const MyComponent = () => {
  const { user, login, signOut } = useAuth();
  // ...
};
```

### Using App Context
```tsx
import { useApp } from '@/context/AppContext';

const MyComponent = () => {
  const { analysisHistory, currentAnalysis } = useApp();
  // ...
};
```

### Using Components
```tsx
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';

<Card>
  <Input label="Email" />
  <Button title="Submit" />
</Card>
```

**See**: [README.md - Component Usage](./README.md#component-usage-examples)

## Quick Command Reference

```bash
# Installation
npm install

# Development
npm start
npm run ios
npm run android

# Type checking
npx tsc --noEmit

# Building
eas build --platform ios
eas build --platform android
```

**Full guide**: [INSTALLATION.md - Common Commands](./INSTALLATION.md#common-commands)

## Project Statistics

- **Total Files**: 27
- **Total Code**: ~2,500 lines
- **Screens**: 9 (3 auth + 6 main)
- **Components**: 4 reusable UI components
- **Services**: 3 (ingredients, recommendations, storage)
- **TypeScript Coverage**: 100%
- **Documentation**: 1,400+ lines

**See**: [BUILD_SUMMARY.md - Statistics](./BUILD_SUMMARY.md#project-statistics)

## Getting Help

### Step-by-Step Issues
1. Check relevant documentation
2. Review error message carefully
3. See troubleshooting guide
4. Clear cache and restart
5. Reinstall dependencies

### Code Issues
1. Check src/ code examples
2. Review component implementations
3. Check context patterns
4. Review service examples

### Setup Issues
1. Follow INSTALLATION.md step-by-step
2. Verify prerequisites
3. Check environment setup
4. Use troubleshooting guide

## What's Next?

### To Start Development
1. Run through [INSTALLATION.md](./INSTALLATION.md)
2. Verify everything works
3. Explore [PROJECT_STRUCTURE.md](./PROJECT_STRUCTURE.md)
4. Review code in `src/`

### To Deploy
1. Read [INSTALLATION.md - Building](./INSTALLATION.md#building-for-production)
2. Follow deployment steps
3. Submit to app stores

### To Extend
1. Review [PROJECT_STRUCTURE.md - Extensibility](./PROJECT_STRUCTURE.md#future-extensibility)
2. Add new screens/components
3. Update services as needed
4. Test thoroughly

---

## Documentation Summary

| Document | Best For | Read Time |
|----------|----------|-----------|
| BUILD_SUMMARY.md | Overview of what was built | 10 min |
| INSTALLATION.md | Getting app running | 15 min |
| README.md | Features & setup | 20 min |
| PROJECT_STRUCTURE.md | Understanding architecture | 25 min |
| Individual code files | Implementation details | Variable |

---

**Last Updated**: 2026-03-13
**Version**: 1.0.0
**Status**: Complete & Production Ready

Happy building! 🚀
