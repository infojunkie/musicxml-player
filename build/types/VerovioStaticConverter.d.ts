import type { TimeMapEntry } from 'verovio';
import type { IMIDIConverter, MeasureTimemap } from './interfaces/IMIDIConverter';
import { PlayerOptions } from './Player';
import { VerovioConverterBase } from './VerovioConverterBase';
/**
 * Implementation of IMIDIConverter that uses statically-rendered Verovio assets:
 * - MIDI file as obtained by `verovio --xml-id-checksum -t midi /path/to/score.musicxml`
 * - Timemap JSON file as obtained by `verovio --xml-id-checksum -t timemap --timemap-options '{ "includeMeasures": true, "includeRests": true }' /path/to/score.musicxml`
 */
export declare class VerovioStaticConverter extends VerovioConverterBase implements IMIDIConverter {
    protected _midiOrUri: ArrayBuffer | string;
    protected _timemapOrUri?: TimeMapEntry[] | string | undefined;
    protected _timemap?: MeasureTimemap;
    protected _midi?: ArrayBuffer;
    constructor(_midiOrUri: ArrayBuffer | string, _timemapOrUri?: TimeMapEntry[] | string | undefined);
    initialize(musicXml: string, options: Required<PlayerOptions>): Promise<void>;
    get midi(): ArrayBuffer;
    get timemap(): MeasureTimemap;
    get version(): string;
}
//# sourceMappingURL=VerovioStaticConverter.d.ts.map