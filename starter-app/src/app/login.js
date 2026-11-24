import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { FormField } from '../components/FormFields';
import { useAuth } from '../context/AuthContext';
import { colors, screenStyles } from '../lib/theme';

// Done for you. Signs in with the email and password, and shows the server's message if it
// fails. There's no navigation here: signing in changes the guards in _layout.js, and the
// router moves to the Dashboard by itself.

export default function LoginScreen() {
  const { signIn } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSignIn() {
    setErrorMessage('');
    setIsSubmitting(true);

    try {
      await signIn({ email: email.trim(), password });
    } catch (error) {
      setErrorMessage(error.message);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <ScrollView
      style={screenStyles.screen}
      contentContainerStyle={screenStyles.content}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={screenStyles.title}>Gig Tracker</Text>
      <Text style={screenStyles.body}>Sign in to see your gigs.</Text>

      <FormField
        label="Email"
        value={email}
        onChangeText={setEmail}
        placeholder="student1@example.com"
        autoCapitalize="none"
        autoComplete="email"
        keyboardType="email-address"
      />
      <FormField
        label="Password"
        value={password}
        onChangeText={setPassword}
        placeholder="Password123!"
        autoComplete="current-password"
        secureTextEntry
      />

      {errorMessage !== '' && (
        <View style={styles.errorBox}>
          <Text style={styles.errorText}>{errorMessage}</Text>
        </View>
      )}

      <Pressable
        style={[screenStyles.button, isSubmitting && styles.buttonDisabled]}
        onPress={handleSignIn}
        disabled={isSubmitting}
      >
        <Text style={screenStyles.buttonLabel}>{isSubmitting ? 'Signing in...' : 'Sign in'}</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  errorBox: {
    padding: 12,
    borderWidth: 1,
    borderColor: colors.errorBorder,
    borderRadius: 12,
    backgroundColor: colors.errorBackground,
  },
  errorText: {
    fontSize: 14,
    color: colors.error,
  },
  buttonDisabled: {
    opacity: 0.5,
  },
});
