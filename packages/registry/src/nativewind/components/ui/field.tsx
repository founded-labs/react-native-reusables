import { Label } from '@/registry/nativewind/components/ui/label';
import { Text } from '@/registry/nativewind/components/ui/text';
import { cn } from '@/registry/nativewind/lib/utils';
import * as React from 'react';
import { View } from 'react-native';

type FieldOrientation = 'vertical' | 'horizontal';

interface FieldContextValue {
  orientation: FieldOrientation;
  disabled?: boolean;
  invalid?: boolean;
}

const FieldContext = React.createContext<FieldContextValue | null>(null);

function useFieldContext() {
  return React.useContext(FieldContext) ?? { orientation: 'vertical' as const };
}

function FieldSet({
  className,
  ...props
}: React.ComponentProps<typeof View> & React.RefAttributes<View>) {
  return <View className={cn('flex w-full flex-col gap-3', className)} {...props} />;
}

function FieldLegend({
  className,
  variant = 'legend',
  ...props
}: Omit<React.ComponentProps<typeof Text>, 'variant'> & {
  variant?: 'legend' | 'label';
}) {
  return (
    <Text
      className={cn('font-medium', variant === 'legend' ? 'text-base' : 'text-sm', className)}
      {...props}
    />
  );
}

function FieldGroup({
  className,
  ...props
}: React.ComponentProps<typeof View> & React.RefAttributes<View>) {
  return <View className={cn('flex w-full flex-col gap-3', className)} {...props} />;
}

function Field({
  className,
  orientation = 'vertical',
  disabled,
  invalid,
  ...props
}: React.ComponentProps<typeof View> &
  React.RefAttributes<View> & {
    orientation?: FieldOrientation;
    disabled?: boolean;
    invalid?: boolean;
  }) {
  const contextValue = React.useMemo(
    () => ({ orientation, disabled, invalid }),
    [orientation, disabled, invalid]
  );
  return (
    <FieldContext.Provider value={contextValue}>
      <View
        aria-invalid={invalid}
        className={cn(
          'flex w-full gap-2',
          orientation === 'horizontal' ? 'flex-row items-center' : 'flex-col',
          className
        )}
        {...props}
      />
    </FieldContext.Provider>
  );
}

function FieldContent({
  className,
  ...props
}: React.ComponentProps<typeof View> & React.RefAttributes<View>) {
  return <View className={cn('flex flex-1 flex-col gap-1', className)} {...props} />;
}

function FieldLabel({ className, disabled, ...props }: React.ComponentProps<typeof Label>) {
  const field = useFieldContext();
  return (
    <Label
      className={cn(field.invalid && 'text-destructive', className)}
      disabled={disabled ?? field.disabled}
      {...props}
    />
  );
}

function FieldTitle({ className, ...props }: React.ComponentProps<typeof Text>) {
  const { disabled } = useFieldContext();
  return (
    <Text
      className={cn(
        'flex flex-row items-center gap-2 text-sm font-medium',
        disabled && 'opacity-50',
        className
      )}
      {...props}
    />
  );
}

function FieldDescription({ className, ...props }: React.ComponentProps<typeof Text>) {
  return <Text className={cn('text-muted-foreground text-sm', className)} {...props} />;
}

function FieldSeparator({
  children,
  className,
  ...props
}: React.ComponentProps<typeof View> &
  React.RefAttributes<View> & {
    children?: React.ReactNode;
  }) {
  return (
    <View className={cn('relative min-h-5 w-full justify-center', className)} {...props}>
      <View className="bg-border absolute left-0 right-0 top-1/2 h-px" />
      {!!children && (
        <Text className="bg-background text-muted-foreground self-center px-2 text-sm">
          {children}
        </Text>
      )}
    </View>
  );
}

function FieldError({
  className,
  children,
  errors,
  ...props
}: React.ComponentProps<typeof View> &
  React.RefAttributes<View> & {
    errors?: ({ message?: string } | undefined)[];
  }) {
  const content = React.useMemo(() => {
    if (children) {
      return children;
    }
    if (!errors?.length) {
      return null;
    }
    const uniqueErrors = [
      ...new Map(errors.map((error) => [error?.message, error])).values(),
    ].filter((error) => !!error?.message);
    if (uniqueErrors.length === 0) {
      return null;
    }
    if (uniqueErrors.length === 1) {
      return uniqueErrors[0]?.message;
    }
    return (
      <View className="flex-col gap-1">
        {uniqueErrors.map((error, index) => (
          <Text key={index} className="text-destructive text-sm font-normal">
            {'\u2022 ' + error?.message}
          </Text>
        ))}
      </View>
    );
  }, [children, errors]);

  if (!content) {
    return null;
  }

  return (
    <View role="alert" className={cn('flex-col gap-1', className)} {...props}>
      {typeof content === 'string' ? (
        <Text className="text-destructive text-sm font-normal">{content}</Text>
      ) : (
        content
      )}
    </View>
  );
}

export {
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
};
export type { FieldOrientation };
