import type { ReactNode } from 'react';

export function Section({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: ReactNode;
}) {
  return (
    <section className="rounded-lg border border-border bg-card p-5">
      <h3 className="text-base font-semibold text-default">{title}</h3>
      {description ? <p className="mt-1 text-sm text-subtle">{description}</p> : null}
      <div className="mt-4">{children}</div>
    </section>
  );
}
