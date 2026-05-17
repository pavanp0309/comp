import type { Meta } from '@storybook/react-vite';
import { useState } from 'react';
import { Button } from '@/components/core/Button';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/core/Card';
import { VStack } from '@/components/layout/Stack';
import { Input, Label, PasswordInput } from '@/modules/form/primitives';

/**
 * ## Login Block
 *
 * Demonstrates how to compose X1 primitives into a login form with
 * client-side inline validation. Copy the pattern into your app and
 * wire up your own API call, routing, and auth state.
 *
 * **Primitives used:** `Card` · `Button` · `Input` · `PasswordInput` · `Label` · `VStack`
 */
const meta: Meta = {
  title: 'Blocks/Auth/Login',
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
};

export default meta;

export function LoginCard() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [usernameError, setUsernameError] = useState<string | undefined>();
  const [passwordError, setPasswordError] = useState<string | undefined>();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    let valid = true;

    if (!username.trim()) {
      setUsernameError('Username is required.');
      valid = false;
    }
    if (!password) {
      setPasswordError('Password is required.');
      valid = false;
    } else if (password.length < 8) {
      setPasswordError('Password must be at least 8 characters.');
      valid = false;
    }

    if (valid) {
      // wire up your own API call here
    }
  };

  return (
    <Card variant="outlined" className="mx-auto w-full max-w-sm">
      <CardHeader>
        <div className="flex justify-center pb-2">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary">
            <span className="text-lg font-bold text-primary-foreground">X1</span>
          </div>
        </div>
      </CardHeader>

      <CardContent>
        <form id="login-form" onSubmit={handleSubmit} noValidate>
          <VStack gap={4}>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="username">Username</Label>
              <Input
                id="username"
                type="text"
                placeholder="Enter your username"
                value={username}
                onChange={(v) => {
                  setUsername(v);
                  setUsernameError(undefined);
                }}
                isInvalid={!!usernameError}
                errorMessage={usernameError}
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="password">Password</Label>
              <PasswordInput
                id="password"
                placeholder="Enter your password"
                value={password}
                onChange={(v) => {
                  setPassword(v);
                  setPasswordError(undefined);
                }}
                isInvalid={!!passwordError}
                errorMessage={passwordError}
              />
            </div>
          </VStack>
        </form>
      </CardContent>

      <CardFooter>
        <Button type="submit" form="login-form" className="w-full">
          Sign in
        </Button>
      </CardFooter>
    </Card>
  );
}

LoginCard.storyName = 'Login Card';
