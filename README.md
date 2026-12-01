# @expo/ui: `visible-password` uses the text keyboard on Android

A blank Expo SDK 58 app with `@expo/ui` 58.0.30. `App.tsx` has an `@expo/ui` `TextInput` with `keyboardType="visible-password"`, a Show button that flips `secureTextEntry`, and a plain Notes `TextInput`.

## Reproduce

1. `npm install`
2. `npx expo run:android`, on a device or emulator with Gboard.
3. Tap the password field and type `plom`. The field is masked, and Gboard shows its password layout with a number row and no suggestion strip.
4. Tap Show, tap the end of the field and type `vrask`. Gboard switches to its text layout and shows `plomvrask` in its suggestion strip.
5. Tap Notes and type `plom`. Gboard offers `plomvrask`, which is not a dictionary word, so it learned the password in step 4.

| Step 3 | Step 4 | Step 5 |
| --- | --- | --- |
| ![Hidden: password layout](screenshots/step2-hidden-password-layout.png) | ![Shown: text layout](screenshots/step3-shown-text-layout-suggests-password.png) | ![Notes offers the password](screenshots/step4-notes-offers-learned-password.png) |

## Expected

The field keeps the password keyboard type while the text is shown, as React Native's own `TextInput` does for `visible-password`. Gboard then neither suggests nor learns the password.

## Cause

`src/universal/TextInput/index.android.tsx` maps `'visible-password'` to the Compose `'text'` keyboard type. [expo/expo#52010](https://github.com/expo/expo/pull/52010) gives a `secureTextEntry` field the password type, but only while `secureTextEntry` is true.
