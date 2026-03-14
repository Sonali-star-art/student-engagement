# DermaAI Mobile - Complete Project Structure Guide

## Directory Overview

```
DermaAI-Mobile/
│
├── App.tsx                              # Main entry point
├── app.json                             # Expo configuration
├── babel.config.js                      # Babel config with reanimated
├── tsconfig.json                        # TypeScript config
├── package.json                         # Dependencies & scripts
├── .gitignore                           # Git ignore rules
│
├── assets/
│   └── fonts/
│       ├── Geist-Regular.ttf
│       └── Geist-Bold.ttf
│
├── src/
│   │
│   ├── navigation/                      # React Navigation setup
│   │   ├── RootNavigator.tsx           # Entry point for auth/app navigation
│   │   ├── AuthNavigator.tsx           # Auth stack navigation
│   │   └── MainNavigator.tsx           # Main app navigation (tabs + stacks)
│   │
│   ├── screens/                         # All screen components
│   │   ├── auth/
│   │   │   ├── OnboardingScreen.tsx    # App intro & feature showcase
│   │   │   ├── LoginScreen.tsx         # Email/password login
│   │   │   └── SignUpScreen.tsx        # User registration
│   │   │
│   │   └── main/
│   │       ├── HomeScreen.tsx           # Main dashboard & quick actions
│   │       ├── QuestionnaireScreen.tsx  # 4-step profile questionnaire
│   │       ├── AnalyzeScreen.tsx        # Camera/gallery photo upload
│   │       ├── RecommendationsScreen.tsx # Ingredients/routine/ayurveda tabs
│   │       ├── DermatologistsScreen.tsx  # Search & filter doctors
│   │       └── DashboardScreen.tsx       # User profile & history
│   │
│   ├── components/                      # Reusable UI components
│   │   └── ui/
│   │       ├── Button.tsx              # Primary/secondary/outline buttons
│   │       ├── Card.tsx                # Container with shadow & variants
│   │       ├── Input.tsx               # Text input with label & error
│   │       └── Select.tsx              # Dropdown select component
│   │
│   ├── context/                         # React Context providers
│   │   ├── AuthContext.tsx             # Authentication state & methods
│   │   └── AppContext.tsx              # Analysis history & app state
│   │
│   ├── services/                        # Business logic & utilities
│   │   ├── ingredients.ts              # Ingredient database & filtering
│   │   ├── recommendationEngine.ts     # Recommendation logic
│   │   └── storage.ts                  # AsyncStorage utilities
│   │
│   └── types/                           # TypeScript interfaces (future)
│       └── index.ts                    # Global type definitions
│
└── README.md                            # Setup & feature documentation
```

## File-by-File Breakdown

### Core Files

**App.tsx** (51 lines)
- Initializes Expo with font loading
- Sets up navigation container
- Wraps app with AuthProvider and AppProvider
- Handles splash screen

**app.json** (45 lines)
- Expo configuration
- iOS/Android-specific settings
- Permission requirements
- Plugin configurations

**tsconfig.json** (23 lines)
- TypeScript compiler options
- Path aliases (@/*)
- ES2020 target

**package.json** (37 lines)
- Dependencies: React 18.2, React Native 0.74
- Navigation, AsyncStorage, Camera, Location
- Lucide React Native for icons
- Scripts for start, android, ios

### Navigation (90 lines total)

**RootNavigator.tsx** (20 lines)
- Decides between AuthNavigator or MainNavigator
- Shows loading spinner during auth check
- Context: useAuth()

**AuthNavigator.tsx** (24 lines)
- Stack: Onboarding → Login → SignUp
- Header hidden for clean auth UX
- Screen component references

**MainNavigator.tsx** (173 lines)
- Bottom Tab Navigator (5 tabs)
- Each tab has its own stack
- Tabs: Home, Analyze, Recommendations, Dermatologists, Dashboard
- Custom tab icons from Lucide React Native

### Screens (1,400+ lines)

**Authentication Screens** (450 lines)

1. **OnboardingScreen.tsx** (130 lines)
   - Hero title "DermaAI"
   - 3 feature cards with icons
   - Sign In / Create Account buttons
   - Navigation to Login or SignUp

2. **LoginScreen.tsx** (144 lines)
   - Email input
   - Password input
   - Forgot password link
   - Sign In button with loading state
   - Link to signup

3. **SignUpScreen.tsx** (178 lines)
   - Name input
   - Email input
   - Password input
   - Confirm password input
   - Terms agreement text
   - Sign Up button
   - Link to login

**Main Screens** (950+ lines)

1. **HomeScreen.tsx** (241 lines)
   - Greeting with user name
   - 3 quick action cards (Analyze, Recommendations, Doctors)
   - Profile status card or complete profile prompt
   - How it works info card
   - Navigation to all main features

2. **QuestionnaireScreen.tsx** (380 lines)
   - 4-step form with progress bar
   - Step 1: Skin type selection (5 options)
   - Step 2: Skin concerns multi-select (7 options)
   - Step 3: Allergies multi-select (6 options)
   - Step 4: Review all selections
   - Back/Next navigation with form validation
   - Saves to user profile

3. **AnalyzeScreen.tsx** (304 lines)
   - Camera view with take photo button
   - Gallery upload option
   - Image preview after selection
   - Analysis loading state (2 second simulation)
   - Photo upload tips card
   - Navigates to recommendations after analysis

4. **RecommendationsScreen.tsx** (286 lines)
   - Latest analysis score card
   - 3 tabs: Ingredients, Routine, Ayurveda
   - Ingredients: 10+ cards with benefits & level
   - Routine: 3 time periods with numbered steps
   - Ayurveda: 3 treatments with duration & benefits

5. **DermatologistsScreen.tsx** (260 lines)
   - Search by name input
   - Concern-based filter display
   - Doctor cards with:
     - Name, specialty, rating
     - Distance & address
     - Call & message buttons
   - Call/SMS integration with Linking API

6. **DashboardScreen.tsx** (338 lines)
   - User avatar with initials
   - Quick stats (analyses, avg score, skin type)
   - Profile information section
   - Recent analysis history
   - Edit profile & sign out buttons
   - Version number footer

### Components (360 lines total)

**UI Components** (src/components/ui/)

1. **Button.tsx** (121 lines)
   - Variants: primary, secondary, outline
   - Sizes: sm, md, lg
   - Loading state with spinner
   - Icon support
   - Disabled state

2. **Card.tsx** (51 lines)
   - Variants: default, primary, secondary
   - Shadow & border styling
   - Flex container for content

3. **Input.tsx** (90 lines)
   - Label support
   - Placeholder text
   - Error state with message
   - Multiple keyboard types
   - Multiline support
   - Secure text entry for passwords

4. **Select.tsx** (144 lines)
   - Modal-based dropdown
   - Option list with scrolling
   - Active state highlighting
   - Custom styling

### Context (176 lines total)

**AuthContext.tsx** (114 lines)
- User interface definition
- signUp(email, password, name)
- login(email, password)
- signOut()
- updateUserProfile()
- useAuth() hook
- AsyncStorage persistence

**AppContext.tsx** (62 lines)
- AnalysisResult interface
- analysisHistory state
- currentAnalysis state
- addAnalysis() method
- useApp() hook

### Services (312 lines total)

**ingredients.ts** (126 lines)
- INGREDIENTS database with 10 items:
  - Niacinamide, Retinol, Hyaluronic Acid
  - Salicylic Acid, Vitamin C, Glycolic Acid
  - Kojic Acid, Neem, Turmeric, Sandalwood
- Each ingredient has: benefits, suitable skin types, concentration
- filterIngredients(skinType, allergies) function

**recommendationEngine.ts** (103 lines)
- CONCERN_INGREDIENTS mapping
- Acne → Salicylic Acid, Niacinamide, Neem
- Wrinkles → Retinol, Vitamin C, Hyaluronic Acid
- Dark Spots → Kojic Acid, Vitamin C
- recommendIngredientsForConditions() function
- buildSkincareRoutine() function

**storage.ts** (83 lines)
- saveAnalysisToHistory()
- getAnalysisHistory()
- clearAnalysisHistory()
- deleteAnalysis()
- getLatestAnalysis()
- getAverageHealthScore()
- All use AsyncStorage under the hood

## Data Flow

### Authentication Flow
```
OnboardingScreen
  ↓
  ├→ LoginScreen → useAuth.login() → AuthContext updates → MainNavigator
  │
  └→ SignUpScreen → useAuth.signUp() → AuthContext updates → MainNavigator
```

### Analysis Flow
```
HomeScreen (no analysis yet)
  ↓
QuestionnaireScreen → updateUserProfile() → user.completedQuestionnaire = true
  ↓
AnalyzeScreen → Photo capture/upload → Analysis simulation
  ↓
addAnalysis() → AppContext adds to history
  ↓
RecommendationsScreen → recommendIngredientsForConditions() → Display results
```

### Data Persistence
```
AsyncStorage (Device Storage)
  ├── user_data → User profile & auth
  ├── analysis_history_{userId} → All past analyses
  └── preferences → App preferences
```

## Color System

| Usage | Color | Hex |
|-------|-------|-----|
| Primary CTA | Purple | #6B5FD9 |
| Secondary CTA | Teal | #30B0C0 |
| Accent | Orange | #FF9500 |
| Error | Red | #FF6B6B |
| Success | Green | #4CAF50 |
| Background | White | #FFFFFF |
| Light BG | Purple Tint | #F5F2FF |
| Light BG 2 | Teal Tint | #E8F7F9 |
| Borders | Light Gray | #E5E5E5 |
| Text Primary | Dark Gray | #333333 |
| Text Secondary | Medium Gray | #666666 |
| Text Tertiary | Light Gray | #999999 |

## Typography

| Element | Font | Size | Weight |
|---------|------|------|--------|
| Hero Title | Geist | 28px | Bold |
| Screen Title | Geist | 24px | Bold |
| Section Title | Geist | 18px | Bold |
| Card Title | Geist | 16px | Bold |
| Body | Geist | 14px | Regular |
| Caption | Geist | 12px | Regular |
| Button | Geist | 16px | Bold |

## Navigation Structure

```
Root Navigator
  ├── Auth Navigator (before login)
  │   ├── Onboarding (initial)
  │   ├── Login
  │   └── SignUp
  │
  └── Main Navigator (after login)
      └── Bottom Tab Navigator
          ├── Home Stack
          │   ├── HomeScreen
          │   └── QuestionnaireScreen
          ├── Analyze Stack
          │   └── AnalyzeScreen
          ├── Recommendations Stack
          │   └── RecommendationsScreen
          ├── Dermatologists Stack
          │   └── DermatologistsScreen
          └── Dashboard Stack
              └── DashboardScreen
```

## State Management

### Global State (Context)
- **Auth State**: User profile, authentication status, login/logout
- **App State**: Analysis history, current analysis, recommendations

### Local State (useState)
- Form inputs, modals, tab selections, loading states

### Async Storage
- Persistent user data, analysis history, preferences

## Future Extensibility

### Adding New Screen
1. Create screen in `src/screens/main/`
2. Add to navigation in `MainNavigator.tsx`
3. Use `useAuth()` and `useApp()` for state

### Adding Component
1. Create in `src/components/ui/`
2. Export from barrel index
3. Use in screens

### Adding Service
1. Create in `src/services/`
2. Export utility functions
3. Call from screens or context

---

**Total Lines of Code: ~2,500**
**Total Files: 27**
**Screens: 6**
**Components: 4**
**Services: 3**
