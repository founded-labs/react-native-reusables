import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
  FieldTitle,
} from '@/registry/nativewind/components/ui/field';
import { Input } from '@/registry/nativewind/components/ui/input';
import { Switch } from '@/registry/nativewind/components/ui/switch';
import * as React from 'react';

export function FieldPreview() {
  const [notifications, setNotifications] = React.useState(true);

  return (
    <FieldSet className="w-full max-w-sm">
      <FieldLegend>Profile</FieldLegend>
      <FieldDescription>These details appear on your public profile.</FieldDescription>
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="username" nativeID="username">
            Username
          </FieldLabel>
          <Input
            id="username"
            autoComplete="username"
            autoCapitalize="none"
            placeholder="evilrabbit"
          />
          <FieldDescription>Choose a unique username for your account.</FieldDescription>
        </Field>
        <Field invalid>
          <FieldLabel htmlFor="email" nativeID="email">
            Email
          </FieldLabel>
          <Input
            id="email"
            keyboardType="email-address"
            textContentType="emailAddress"
            autoComplete="email"
            autoCapitalize="none"
            placeholder="m@example.com"
            aria-invalid
            className="border-destructive"
          />
          <FieldError errors={[{ message: 'Enter a valid email address.' }]} />
        </Field>
        <FieldSeparator>Preferences</FieldSeparator>
        <Field orientation="horizontal">
          <FieldContent>
            <FieldTitle>Notifications</FieldTitle>
            <FieldDescription>Receive updates about your account.</FieldDescription>
          </FieldContent>
          <Switch
            id="notifications"
            nativeID="notifications"
            checked={notifications}
            onCheckedChange={setNotifications}
          />
        </Field>
      </FieldGroup>
    </FieldSet>
  );
}
