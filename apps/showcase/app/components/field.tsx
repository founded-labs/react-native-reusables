import { FieldPreview } from '@/registry/examples/field';
import * as React from 'react';
import { Platform, View } from 'react-native';
import { KeyboardAwareScrollView, KeyboardGestureArea } from 'react-native-keyboard-controller';

const WEB_CENTERED = {
  flexGrow: 1,
  justifyContent: 'center',
  alignItems: 'center',
  padding: 24,
} as const;

export default function FieldScreen() {
  return (
    <KeyboardGestureArea interpolator="ios" style={{ flex: 1 }}>
      <KeyboardAwareScrollView
        contentContainerClassName="flex-1 justify-center items-center p-6"
        contentContainerStyle={Platform.select({ web: WEB_CENTERED })}
        keyboardDismissMode="interactive"
        keyboardShouldPersistTaps="handled">
        <View className="w-full max-w-sm">
          <FieldPreview />
        </View>
      </KeyboardAwareScrollView>
    </KeyboardGestureArea>
  );
}
