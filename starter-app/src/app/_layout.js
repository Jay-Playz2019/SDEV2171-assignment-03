import { Stack } from 'expo-router';
import { AuthProvider, useAuth } from '../context/AuthContext';
import { colors } from '../lib/theme';
import { GigsProvider } from '../context/GigsContext';

// The sign-in screen and the guards are done for you, the same way as lesson 17. Signed-out
// users only get the Sign In screen. Signing in moves them to the Dashboard automatically.

export default function Layout() {
  return (
    <AuthProvider>
      <RootNavigator />
    </AuthProvider>
  );
}

// A separate component, so it renders inside AuthProvider and can call useAuth().
function RootNavigator() {
  const { isSignedIn } = useAuth();

  // Stage 2, step 1: wrap the Stack in <GigsProvider>, so every screen can call useGigs().
  // GigsProvider goes here, inside AuthProvider, because it needs the token from useAuth().
  return (
    <GigsProvider>
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: colors.background },
          headerTintColor: colors.text,
          contentStyle: { backgroundColor: colors.background },
        }}
      >
        <Stack.Protected guard={isSignedIn}>
          <Stack.Screen name="index" options={{ title: 'Dashboard' }} />
          <Stack.Screen name="gig-entry" options={{ title: 'Gig Entry' }} />
          <Stack.Screen name="gig-list" options={{ title: 'Gig List' }} />
          <Stack.Screen name="gig-metrics" options={{ title: 'Gig Metrics' }} />
        </Stack.Protected>

        <Stack.Protected guard={!isSignedIn}>
          <Stack.Screen name="login" options={{ title: 'Sign In' }} />
        </Stack.Protected>
      </Stack>
    </GigsProvider>
  );
}
