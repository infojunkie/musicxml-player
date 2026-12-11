import type { VerovioOptions } from 'verovio';
import { VerovioToolkit } from 'verovio/esm';
import type { ISheetRenderer } from './interfaces/ISheetRenderer';
import type { MeasureIndex, MillisecsTimestamp, PlayerOptions } from './Player';
import { VerovioRendererBase } from './VerovioRendererBase';
/**
 * Implementation of ISheetRenderer that uses Verovio to convert a MusicXML file to SVGs and timemap.
 * @see https://book.verovio.org/toolkit-reference/toolkit-methods.html#rendertosvg
 * @see https://book.verovio.org/toolkit-reference/toolkit-methods.html#rendertotimemap
 */
export declare class VerovioRenderer extends VerovioRendererBase implements ISheetRenderer {
    protected _vrv?: VerovioToolkit;
    protected _vrvOptions: VerovioOptions;
    constructor(vrvOptions?: VerovioOptions);
    destroy(): void;
    initialize(container: HTMLElement, musicXml: string, options: Required<PlayerOptions>): Promise<void>;
    moveTo(index: MeasureIndex, start: MillisecsTimestamp, offset: MillisecsTimestamp, duration?: MillisecsTimestamp): void;
    onResize(): void;
    onEvent(): void;
    get version(): string;
    protected _redraw(): void;
}
//# sourceMappingURL=VerovioRenderer.d.ts.map