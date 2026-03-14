# DermaAI Mobile App - React Native

A comprehensive AI-powered skin analysis mobile application built with React Native and Expo. Provides personalized skincare recommendations, ingredient analysis, and dermatologist finder.

## Project Structure

```
DermaAI-Mobile/
├── App.tsx                          # Main app entry point
├── src/
│   ├── navigation/
│   │   ├── RootNavigator.tsx       # Root navigation logic
│   │   ├── AuthNavigator.tsx       # Auth stack (Login, SignUp, Onboarding)
│   │   └── MainNavigator.tsx       # Main app navigator (Tabs + Stacks)
│   │
│   ├── screens/
│   │   ├── auth/
│   │   │   ├── OnboardingScreen.tsx  # App introduction
│   │   │   ├── LoginScreen.tsx       # User login
│   │   │   └── SignUpScreen.tsx      # User registration
│   │   │
│   │   └── main/
│   │       ├── HomeScreen.tsx           # Home dashboard
│   │       ├── QuestionnaireScreen.tsx  # User profile setup
│   │       ├── AnalyzeScreen.tsx        # Skin analysis (camera/gallery)
│   │       ├── RecommendationsScreen.tsx # Ingredients & routines
│   │       ├── DermatologistsScreen.tsx  # Find doctors
│   │       └── DashboardScreen.tsx       # User profile & history
│   │
│   ├── components/
│   │   └── ui/
│   │       ├── Button.tsx           # Reusable button component
│   │       ├── Card.tsx             # Card component
│   │       ├── Input.tsx            # Text input component
│   │       └── Select.tsx           # Select/picker component
│   │
│   ├── context/
│   │   ├── AuthContext.tsx          # User authentication state
│   │   └── AppContext.tsx           # App-wide analysis state
│   │
│   ├── services/
│   │   ├── ingredients.ts           # Ingredient database
│   │   ├── recommendationEngine.ts  # Recommendation logic
│   │   └── storage.ts               # AsyncStorage utilities
│   │
│   └── types/
│       └── index.ts                 # TypeScript interfaces
│
├── assets/
│   └── fonts/                       # Custom fonts
├── app.json                         # Expo configuration
├── babel.config.js                  # Babel configuration
├── tsconfig.json                    # TypeScript configuration
├── package.json                     # Dependencies
└── .gitignore
```

## Features

### 1. Authentication
- Sign up with email and password
- Login with existing credentials
- Persistent session using AsyncStorage
- Onboarding flow with app introduction

### 2. User Questionnaire
- 4-step profile setup
- Skin type selection (Oily, Dry, Combination, Normal, Sensitive)
- Skin concerns selection (Acne, Wrinkles, Dark Spots, etc.)
- Allergy identification
- Progress tracking with visual indicators

### 3. Skin Analysis
- Camera integration for real-time photo capture
- Gallery image upload
- AI-powered analysis simulation
- Detection of skin conditions
- Health score calculation
- Confidence level reporting

### 4. Personalized Recommendations
- **Chemical Ingredients Tab**: 10+ skincare ingredients with benefits
  - Niacinamide, Retinol, Hyaluronic Acid, Salicylic Acid, Vitamin C, etc.
  - Detailed information on benefits, concentration, time to results
- **Skincare Routine Tab**: Customized morning, evening, and weekly routines
  - Step-by-step instructions with numbering
  - Ingredient-based recommendations
- **Ayurvedic Treatments Tab**: Traditional remedies
  - Turmeric & Besan, Neem & Tulsi, Honey & Yogurt, etc.
  - DIY instructions and benefits

### 5. Dermatologist Finder
- Location-based doctor search
- Filter by specialty matching user concerns
- Rating and review system
- Direct calling and messaging integration
- Distance calculation

### 6. User Dashboard
- Profile information display
- Analysis history tracking
- Health score trends
- Recent analysis details
- Statistics (total analyses, average score)

## Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Expo CLI: `npm install -g expo-cli`

### Setup Steps

1. **Clone and navigate to project:**
```bash
cd DermaAI-Mobile
```

2. **Install dependencies:**
```bash
npm install
# or
yarn install
```

3. **Start the app:**
```bash
npm start
# or
expo start
```

4. **Run on device:**
- **iOS**: Press `i` in terminal or scan QR code with Camera app
- **Android**: Press `a` in terminal or scan QR code with Expo Go app

## Configuration

### Environment Variables
Create `.env` file in root directory (optional):
```
API_URL=https://api.example.com
AI_MODEL_ENDPOINT=https://ai.example.com
```

### Permissions (app.json)
The app requests these permissions:
- **Camera**: For skin analysis photo capture
- **Location**: For dermatologist location search
- **Photo Library**: For image selection from gallery

## Technology Stack

- **Framework**: React Native with Expo
- **Language**: TypeScript
- **Navigation**: React Navigation v6
- **State Management**: Context API
- **Storage**: AsyncStorage
- **UI Icons**: Lucide React Native
- **Styling**: React Native StyleSheet

## Key Dependencies

```json
{
  "expo": "~51.0.0",
  "react": "18.2.0",
  "react-native": "0.74.0",
  "@react-navigation/native": "^6.1.9",
  "@react-native-async-storage/async-storage": "^1.23.1",
  "expo-camera": "~14.1.0",
  "expo-location": "~16.5.0",
  "expo-image-picker": "~14.7.0",
  "lucide-react-native": "^0.263.1"
}
```

## Component Usage Examples

### Button Component
```tsx
import { Button } from '@/components/ui/Button';

<Button
  title="Analyze"
  onPress={handleAnalyze}
  variant="primary"
  size="lg"
  loading={isLoading}
/>
```

### Card Component
```tsx
import { Card } from '@/components/ui/Card';

<Card variant="primary">
  <Text>Content here</Text>
</Card>
```

### Input Component
```tsx
import { Input } from '@/components/ui/Input';

<Input
  label="Email"
  placeholder="your@email.com"
  value={email}
  onChangeText={setEmail}
  keyboardType="email-address"
  error={emailError}
/>
```

## Usage Flow

1. **Launch App** → Onboarding screen
2. **Create Account** → SignUp screen
3. **Complete Profile** → Questionnaire (4 steps)
4. **Capture Photo** → Analyze screen (camera/gallery)
5. **View Results** → Recommendations (ingredients/routine/ayurveda)
6. **Find Doctor** → Dermatologists screen
7. **Track Progress** → Dashboard screen

## Data Persistence

All user data is stored locally using AsyncStorage:
- User profiles and authentication state
- Analysis history with results
- Skin profile information
- Previous recommendations

## Styling System

### Color Palette
- **Primary**: `#6B5FD9` (Purple)
- **Secondary**: `#30B0C0` (Teal)
- **Accent**: `#FF9500` (Orange)
- **Backgrounds**: `#FFFFFF`, `#F5F2FF`, `#E8F7F9`
- **Text**: `#333333`, `#666666`, `#999999`

### Typography
- **Font Family**: Geist (Regular, Bold)
- **Sizes**: 12px (caption) to 28px (hero title)
- **Line Heights**: 1.4-1.6 for body text

## Performance Optimization

- Component memoization for list rendering
- Image caching for gallery/camera
- AsyncStorage batching for multiple operations
- Lazy loading for analysis history

## Testing

Run tests with:
```bash
npm test
```

## Build for Production

### iOS
```bash
eas build --platform ios
```

### Android
```bash
eas build --platform android
```

## Troubleshooting

### Camera Not Working
- Check `ios/Podfile` and `android/app/build.gradle` for permissions
- Ensure camera permission is granted in app settings

### AsyncStorage Issues
- Clear app cache: Long-press app → App info → Storage → Clear Cache
- Reinstall app if persistent issues occur

### Navigation Not Updating
- Ensure AuthContext is properly initialized
- Check RootNavigator for user state changes

## Future Enhancements

- Real AI model integration for image analysis
- Backend API integration for user data sync
- Push notifications for skincare reminders
- Social features (share results, follow routines)
- Skincare product database with pricing
- Integration with dermatologist booking systems
- Dark mode support
- Multi-language support

## Contributing

1. Create a feature branch
2. Make your changes
3. Test thoroughly
4. Submit pull request

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Support

For issues or questions:
- Open an issue on GitHub
- Contact: support@dermaai.com

---

**Happy Skin Analysis! 🎉**
