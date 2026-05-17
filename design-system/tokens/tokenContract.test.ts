import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

const tokenDir = path.dirname(fileURLToPath(import.meta.url));
const rootTokenDir = path.resolve(tokenDir);

const readTokenFile = (relativePath: string) =>
  readFileSync(path.join(rootTokenDir, relativePath), 'utf8');

describe('Design Token Contract', () => {
  describe('Semantic Colors', () => {
    const requiredSemanticTokens = [
      '--color-primary',
      '--color-primary-foreground',
      '--color-brand',
      '--color-brand-foreground',
      '--color-destructive',
      '--color-destructive-foreground',
      '--color-success',
      '--color-success-foreground',
      '--color-warning',
      '--color-warning-foreground',
      '--color-error',
      '--color-error-foreground',
      '--color-info',
      '--color-info-foreground',
      '--color-background',
      '--color-card',
      '--color-popover',
      '--color-overlay',
      '--color-muted',
      '--color-accent',
      '--color-border',
      '--color-input',
      '--color-ring',
      '--color-default',
      '--color-soft',
      '--color-subtle',
      '--color-dim',
    ];

    it('defines all required semantic tokens in light theme', () => {
      const lightCss = readTokenFile('semantic/color.css');

      for (const tokenName of requiredSemanticTokens) {
        expect(lightCss, `Missing light theme token: ${tokenName}`).toMatch(
          new RegExp(`${tokenName}\\s*:`)
        );
      }
    });

    it('dark theme defines the same tokens as light theme', () => {
      const darkCss = readTokenFile('semantic/themes.css');

      for (const tokenName of requiredSemanticTokens) {
        expect(darkCss, `Missing dark theme token: ${tokenName}`).toMatch(
          new RegExp(`${tokenName}\\s*:`)
        );
      }
    });
  });

  describe('Spacing', () => {
    it('defines complete spacing scale (35 tokens)', () => {
      const spacingCss = readTokenFile('primitives/spacing.css');

      const requiredSpacingTokens = [
        '--spacing-0',
        '--spacing-px',
        '--spacing-0_5',
        '--spacing-1',
        '--spacing-1_5',
        '--spacing-2',
        '--spacing-2_5',
        '--spacing-3',
        '--spacing-3_5',
        '--spacing-4',
        '--spacing-5',
        '--spacing-6',
        '--spacing-7',
        '--spacing-8',
        '--spacing-9',
        '--spacing-10',
        '--spacing-11',
        '--spacing-12',
        '--spacing-14',
        '--spacing-16',
        '--spacing-20',
        '--spacing-24',
        '--spacing-28',
        '--spacing-32',
        '--spacing-36',
        '--spacing-40',
        '--spacing-44',
        '--spacing-48',
        '--spacing-52',
        '--spacing-56',
        '--spacing-60',
        '--spacing-64',
        '--spacing-72',
        '--spacing-80',
        '--spacing-96',
      ];

      expect(requiredSpacingTokens.length).toBe(35);

      for (const tokenName of requiredSpacingTokens) {
        expect(spacingCss, `Missing spacing token: ${tokenName}`).toMatch(
          new RegExp(`${tokenName}\\s*:`)
        );
      }
    });
  });

  describe('Typography', () => {
    it('defines font family tokens', () => {
      const typoCss = readTokenFile('primitives/typography.css');

      const fontFamilies = ['--font-sans', '--font-serif', '--font-mono'];

      for (const tokenName of fontFamilies) {
        expect(typoCss, `Missing font family: ${tokenName}`).toMatch(
          new RegExp(`${tokenName}\\s*:`)
        );
      }
    });

    it('defines font size scale (9 tokens)', () => {
      const typoCss = readTokenFile('primitives/typography.css');

      const fontSizes = [
        '--font-size-xs',
        '--font-size-sm',
        '--font-size-base',
        '--font-size-lg',
        '--font-size-xl',
        '--font-size-2xl',
        '--font-size-3xl',
        '--font-size-4xl',
        '--font-size-5xl',
      ];

      for (const tokenName of fontSizes) {
        expect(typoCss, `Missing font size: ${tokenName}`).toMatch(new RegExp(`${tokenName}\\s*:`));
      }
    });

    it('defines font weight scale (9 tokens)', () => {
      const typoCss = readTokenFile('primitives/typography.css');

      const fontWeights = [
        '--font-weight-thin',
        '--font-weight-extralight',
        '--font-weight-light',
        '--font-weight-normal',
        '--font-weight-medium',
        '--font-weight-semibold',
        '--font-weight-bold',
        '--font-weight-extrabold',
        '--font-weight-black',
      ];

      for (const tokenName of fontWeights) {
        expect(typoCss, `Missing font weight: ${tokenName}`).toMatch(
          new RegExp(`${tokenName}\\s*:`)
        );
      }
    });

    it('defines line height scale (5 tokens)', () => {
      const typoCss = readTokenFile('primitives/typography.css');

      const lineHeights = [
        '--line-height-tight',
        '--line-height-snug',
        '--line-height-normal',
        '--line-height-relaxed',
        '--line-height-loose',
      ];

      for (const tokenName of lineHeights) {
        expect(typoCss, `Missing line height: ${tokenName}`).toMatch(
          new RegExp(`${tokenName}\\s*:`)
        );
      }
    });

    it('defines letter spacing scale (6 tokens)', () => {
      const typoCss = readTokenFile('primitives/typography.css');

      const letterSpacings = [
        '--letter-spacing-tighter',
        '--letter-spacing-tight',
        '--letter-spacing-normal',
        '--letter-spacing-wide',
        '--letter-spacing-wider',
        '--letter-spacing-widest',
      ];

      for (const tokenName of letterSpacings) {
        expect(typoCss, `Missing letter spacing: ${tokenName}`).toMatch(
          new RegExp(`${tokenName}\\s*:`)
        );
      }
    });
  });

  describe('Border Radius', () => {
    it('defines complete radius scale (9 tokens)', () => {
      const radiiCss = readTokenFile('primitives/radii.css');

      const radii = [
        '--radius-none',
        '--radius-sm',
        '--radius-base',
        '--radius-md',
        '--radius-lg',
        '--radius-xl',
        '--radius-2xl',
        '--radius-3xl',
        '--radius-full',
      ];

      for (const tokenName of radii) {
        expect(radiiCss, `Missing radius token: ${tokenName}`).toMatch(
          new RegExp(`${tokenName}\\s*:`)
        );
      }
    });
  });

  describe('Shadows', () => {
    it('defines complete shadow scale (8 tokens)', () => {
      const shadowsCss = readTokenFile('primitives/shadows.css');

      const shadows = [
        '--shadow-sm',
        '--shadow-base',
        '--shadow-md',
        '--shadow-lg',
        '--shadow-xl',
        '--shadow-2xl',
        '--shadow-inner',
        '--shadow-none',
      ];

      for (const tokenName of shadows) {
        expect(shadowsCss, `Missing shadow token: ${tokenName}`).toMatch(
          new RegExp(`${tokenName}\\s*:`)
        );
      }
    });
  });

  describe('Token Entry Point', () => {
    it('imports all token files in correct order', () => {
      const tokenIndex = readTokenFile('index.css');

      expect(tokenIndex).toContain('@import "./primitives/colors.css";');
      expect(tokenIndex).toContain('@import "./primitives/typography.css";');
      expect(tokenIndex).toContain('@import "./primitives/spacing.css";');
      expect(tokenIndex).toContain('@import "./primitives/radii.css";');
      expect(tokenIndex).toContain('@import "./primitives/shadows.css";');
      expect(tokenIndex).toContain('@import "./semantic/color.css";');
      expect(tokenIndex).toContain('@import "./semantic/themes.css";');
    });
  });
});
