import { ClerkProvider } from '@clerk/expo';
import { Slot } from 'expo-router';
import SafeScreen from "../components/SafeScreen";

const publishableKey = process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY;

export default function RootLayout() {
  if (!publishableKey) {
    return null;
  }

  return (
    <ClerkProvider publishableKey={publishableKey}>
      <SafeScreen>
        <Slot />
      </SafeScreen>
    </ClerkProvider>
  );
}