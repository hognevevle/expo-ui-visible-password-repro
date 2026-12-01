import { Host, TextInput, useNativeState } from '@expo/ui';
import { useState } from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';

// On Android, type a password, tap Show and keep typing.
// Hidden: Gboard shows its password layout and no suggestion strip.
// Shown: keyboardType="visible-password" maps to the text keyboard, so Gboard
// shows the typed password in its suggestion strip and learns it.
export default function App() {
  const [shown, setShown] = useState(false);
  const password = useNativeState('');
  return (
    <View style={styles.screen}>
      <Text style={styles.label}>Password</Text>
      <Host matchContents style={styles.field}>
        <TextInput
          value={password}
          secureTextEntry={!shown}
          keyboardType="visible-password"
          autoComplete="current-password"
          placeholder="Password"
        />
      </Host>
      <Button title={shown ? 'Hide' : 'Show'} onPress={() => setShown((value) => !value)} />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, justifyContent: 'center', padding: 24, gap: 12 },
  label: { fontSize: 16 },
  field: { borderWidth: 1, borderColor: '#888', borderRadius: 8, padding: 12 },
});
