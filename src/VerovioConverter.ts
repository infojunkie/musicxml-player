import createVerovioModule from 'verovio/wasm';
import type { VerovioOptions } from 'verovio';
import { VerovioToolkit } from 'verovio/esm';
import type {
  IMIDIConverter,
  MeasureTimemap,
} from './interfaces/IMIDIConverter';
import { VerovioConverterBase } from './VerovioConverterBase';
import { assertIsDefined, atoab } from './helpers';
import type { PlayerOptions } from './Player';

/**
 * Implementation of IMIDIConverter that uses Verovio to convert a MusicXML file to MIDI and timemap.
 * @see https://book.verovio.org/toolkit-reference/toolkit-methods.html#rendertomidi and
 * @see https://book.verovio.org/toolkit-reference/toolkit-methods.html#rendertotimemap
 */
export class VerovioConverter
  extends VerovioConverterBase
  implements IMIDIConverter
{
  protected _vrv?: VerovioToolkit;
  protected _timemap: MeasureTimemap = [];
  protected _midi?: ArrayBuffer;
  protected _vrvOptions: VerovioOptions;

  constructor(vrvOptions?: VerovioOptions) {
    super();
    this._vrvOptions = {
      ...{
        midiNoCue: true,
        xmlIdChecksum: true,
      },
      ...vrvOptions,
    };
  }

  async initialize(
    musicXml: string,
    _vrvOptions: Required<PlayerOptions>,
  ): Promise<void> {
    // Create Verovio toolkit and load MusicXML.
    const VerovioModule = await createVerovioModule();
    this._vrv = new VerovioToolkit(VerovioModule);
    this._vrv.setOptions(this._vrvOptions);
    if (!this._vrv.loadData(musicXml)) {
      throw new Error(`[VerovioConverter.initialize] Failed to load MusicXML.`);
    }

    // Build timemap.
    this._timemap = VerovioConverterBase._parseTimemap(
      this._vrv.renderToTimemap({ includeMeasures: true, includeRests: true }),
    );

    // Render to MIDI.
    this._midi = atoab(this._vrv.renderToMIDI());
  }

  get midi(): ArrayBuffer {
    assertIsDefined(this._midi);
    return this._midi;
  }

  get timemap(): MeasureTimemap {
    return this._timemap;
  }

  get version(): string {
    return `verovio v${this._vrv?.getVersion() ?? 'Unknown'}`;
  }
}
