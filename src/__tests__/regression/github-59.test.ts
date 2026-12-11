import { describe, it, expect, beforeEach } from 'vitest';
import { VerovioRenderer } from '../../VerovioRenderer';
import { installArrayPolyfills } from '../helpers/test-utils';
import MUSIC_XML from '../fixtures/github-59.musicxml?raw';

// Regression test for https://github.com/infojunkie/musicxml-player/issues/59
//
// Verovio can emit a timemap that references ids that are absent from the
// rendered SVG. The fixture below is a two-note tremolo whose start and stop
// ornaments are in different measures; Verovio drops the note from the SVG but
// keeps it in the timemap. VerovioRenderer must skip those unresolved ids
// instead of calling addEventListener() / getBoundingClientRect() on null.

describe('GitHub issue #59', () => {
  beforeEach(() => {
    installArrayPolyfills();
    document.body.innerHTML = '';
  });

  it('initializes when the timemap references an element missing from the SVG', async () => {
    const parent = document.createElement('div');
    Object.defineProperty(parent, 'clientHeight', {
      value: 800,
      configurable: true,
    });
    Object.defineProperty(parent, 'clientWidth', {
      value: 600,
      configurable: true,
    });
    const container = document.createElement('div');
    parent.appendChild(container);
    document.body.appendChild(parent);

    const renderer = new VerovioRenderer();
    try {
      await expect(
        renderer.initialize(container, MUSIC_XML, {
          container,
          musicXml: MUSIC_XML,
          renderer,
          converter: {} as any,
          output: null,
          soundfontUri: '',
          unrollXslUri: '',
          timemapXslUri: '',
          unroll: false,
          mute: false,
          repeat: 1,
          velocity: 1,
          horizontal: false,
          followCursor: false,
          xsltProcessor: {} as any,
        }),
      ).resolves.toBeUndefined();

      expect(container.querySelectorAll('.sheet-page').length).toBe(1);

      // Guard the premise of this regression test: Verovio must actually emit
      // at least one timemap id that is not present in the rendered SVG.
      const events = (renderer as any)._events as {
        on?: string[];
        restsOn?: string[];
      }[];
      const unresolved = events
        .flatMap((event) => [...(event.on ?? []), ...(event.restsOn ?? [])])
        .filter((domid) => !document.getElementById(domid));
      expect(unresolved.length).toBeGreaterThan(0);

      // Geometry recomputation and cursor movement must also tolerate them.
      expect(() => renderer.moveTo(0, 0, 0)).not.toThrow();
      expect(() => renderer.onEvent()).not.toThrow();
    } finally {
      renderer.destroy();
      parent.remove();
    }
  }, 60000);
});
