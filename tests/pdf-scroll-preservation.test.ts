import { describe, it, expect } from 'vitest';
import { clampScrollTop, shouldShowFullLoadingSpinner } from '../src/components/PdfCanvas.tsx';

describe('PdfCanvas Scroll Preservation on Recompile', () => {
  describe('shouldShowFullLoadingSpinner', () => {
    it('returns false when no project is selected', () => {
      expect(shouldShowFullLoadingSpinner(null, null, false)).toBe(false);
    });

    it('returns true on initial load of a project before any PDF has loaded', () => {
      expect(shouldShowFullLoadingSpinner('proj-1', 'proj-1', false)).toBe(true);
    });

    it('returns true when switching to a different project', () => {
      expect(shouldShowFullLoadingSpinner('proj-2', 'proj-1', true)).toBe(true);
    });

    it('returns false on same-project recompile so rendered pages stay mounted and scroll is not collapsed', () => {
      expect(shouldShowFullLoadingSpinner('proj-1', 'proj-1', true)).toBe(false);
    });
  });

  describe('clampScrollTop', () => {
    it('preserves exact scrollTop when document height still accommodates it', () => {
      expect(clampScrollTop(1250, 3000, 800)).toBe(1250);
    });

    it('clamps scrollTop to the new max scroll if the document became shorter after recompile', () => {
      expect(clampScrollTop(2400, 2000, 800)).toBe(1200);
    });

    it('returns 0 when document fits inside the viewport or saved scrollTop is non-positive/invalid', () => {
      expect(clampScrollTop(500, 700, 800)).toBe(0);
      expect(clampScrollTop(-50, 3000, 800)).toBe(0);
      expect(clampScrollTop(Number.NaN, 3000, 800)).toBe(0);
    });
  });
});
