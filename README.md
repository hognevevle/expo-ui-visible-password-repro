# @expo/ui: `visible-password` uses the text keyboard on Android

A blank Expo SDK 58 app with `@expo/ui` 58.0.30. `App.tsx` has one `@expo/ui` `TextInput` with `keyboardType="visible-password"` and a Show button that flips `secureTextEntry`.

## Reproduce

1. `npm install`
2. `npx expo run:android`, on a device or emulator with Gboard.
3. Tap the field and type a word. The field is masked and Gboard shows its password layout, with a number row and no suggestion strip.
4. Tap Show, tap the end of the field and type a word. Gboard switches to its text layout, and the typed password appears in its suggestion strip.

## Expected

The field keeps the password keyboard type while the text is shown, as React Native's own `TextInput` does for `visible-password`. Gboard then neither suggests nor learns the password.

## Cause

`src/universal/TextInput/index.android.tsx` maps `'visible-password'` to the Compose `'text'` keyboard type. [expo/expo#52010](https://github.com/expo/expo/pull/52010) gives a `secureTextEntry` field the password type, but only while `secureTextEntry` is true.
