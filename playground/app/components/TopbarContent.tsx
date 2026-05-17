import { Badge, IconButton } from '@d4ai/x1compoenents/core';
import { SearchInput } from '@d4ai/x1compoenents/form';
import { HStack, Spacer } from '@d4ai/x1compoenents/layout';
import { cn } from '@d4ai/x1compoenents/utils';
import { Bell, Settings } from 'lucide-react';
import { useState } from 'react';

// ─── UserAvatar ───────────────────────────────────────────────────────────────

interface UserAvatarProps {
  name: string;
  role?: string;
}

function UserAvatar({ name, role }: UserAvatarProps) {
  const initials = name
    .split(' ')
    .map((n) => n[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  return (
    <button
      type="button"
      className={cn(
        'flex items-center gap-2 rounded-lg px-2 py-1 transition-colors',
        'hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'
      )}
    >
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">
        {initials}
      </div>
      <div className="hidden flex-col items-start md:flex">
        <span className="text-xs font-medium text-default leading-tight">{name}</span>
        {role && <span className="text-[10px] text-subtle leading-tight">{role}</span>}
      </div>
    </button>
  );
}

// ─── NotificationBell ─────────────────────────────────────────────────────────

interface NotificationBellProps {
  count?: number;
}

function NotificationBell({ count = 0 }: NotificationBellProps) {
  return (
    <div className="relative">
      <IconButton
        icon={<Bell className="h-4 w-4" />}
        aria-label="Notifications"
        variant="ghost"
        size="sm"
      />
      {count > 0 && (
        <span className="pointer-events-none absolute -right-0.5 -top-0.5">
          <Badge variant="error" size="sm">
            {count > 99 ? '99+' : count}
          </Badge>
        </span>
      )}
    </div>
  );
}

// ─── TopbarContent ────────────────────────────────────────────────────────────

export interface TopbarContentProps {
  notificationCount?: number;
  user?: {
    name: string;
    role?: string;
  };
}

export function TopbarContent({
  notificationCount = 0,
  user = { name: '', role: '' },
}: TopbarContentProps) {
  const [search, setSearch] = useState('');

  return (
    <HStack className="w-full items-center gap-2">
      <SearchInput
        value={search}
        onValueChange={setSearch}
        placeholder="Search..."
        aria-label="Global search"
        className="w-xs rounded-3xl"
      />

      <Spacer />

      <NotificationBell count={notificationCount} />

      <IconButton
        icon={<Settings className="h-4 w-4" />}
        aria-label="Settings"
        variant="ghost"
        size="sm"
      />

      {user?.name && (
        <>
          <div className="mx-1 h-5 w-px bg-border" aria-hidden />
          <UserAvatar name={user?.name} role={user?.role} />
        </>
      )}
    </HStack>
  );
}
