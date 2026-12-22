import React from 'react';
import type { RxRenderWidgetProps, RxWidgetInfo, VisRxWidgetProps, VisRxWidgetState } from '@iobroker/types-vis-2';
import type VisRxWidget from '@iobroker/types-vis-2/visRxWidget';

export interface TecalorHeatPumpWidgetState extends VisRxWidgetState {
    operatingMode: string;
    targetTemperature: number | null;
    currentTemperature: number | null;
}

interface TecalorHeatPumpWidgetData {
    operatingModeOid: string;
    targetTemperatureOid: string;
    currentTemperatureOid: string;
}

export default class TecalorHeatPumpWidget extends (window.visRxWidget as typeof VisRxWidget)<
    TecalorHeatPumpWidgetData,
    TecalorHeatPumpWidgetState
> {
    static adapter: string;

    constructor(props: VisRxWidgetProps) {
        super(props);
        this.state = {
            ...this.state,
            operatingMode: '',
            targetTemperature: null,
            currentTemperature: null,
        };
    }

    static getWidgetInfo(): RxWidgetInfo {
        return {
            id: 'tplTecalorHeatPumpWidget',
            visSet: 'tecalor',
            visSetIcon: 'widgets/tecalor/img/tecalor.svg',
            visSetLabel: 'tecalor_heat_pump',
            visSetColor: '#e36f1e',
            visName: 'TecalorHeatPumpWidget',
            visAttrs: [
                {
                    name: 'data',
                    fields: [
                        {
                            name: 'operatingModeOid',
                            label: 'operating_mode',
                            type: 'id',
                        },
                        {
                            name: 'targetTemperatureOid',
                            label: 'target_temperature',
                            type: 'id',
                        },
                        {
                            name: 'currentTemperatureOid',
                            label: 'current_temperature',
                            type: 'id',
                        },
                    ],
                },
            ],
            visPrev: 'widgets/tecalor/img/tecalor-preview.svg',
        };
    }

    getWidgetInfo(): RxWidgetInfo {
        return TecalorHeatPumpWidget.getWidgetInfo();
    }

    static getI18nPrefix(): string {
        return `${TecalorHeatPumpWidget.adapter}_`;
    }

    private readValue(id: string): unknown {
        if (!id) {
            return undefined;
        }
        return this.state.values[`${id}.val`];
    }

    propertiesUpdate(): void {
        this.setState({
            operatingMode: String(this.readValue(this.state.rxData.operatingModeOid) ?? ''),
            targetTemperature: this.readValue(this.state.rxData.targetTemperatureOid) as number | null,
            currentTemperature: this.readValue(this.state.rxData.currentTemperatureOid) as number | null,
        });
    }

    componentDidMount(): void {
        super.componentDidMount();
        this.propertiesUpdate();
    }

    onRxDataChanged(): void {
        this.propertiesUpdate();
    }

    onStateUpdated(): void {
        this.propertiesUpdate();
    }

    renderWidgetBody(props: RxRenderWidgetProps): React.JSX.Element {
        super.renderWidgetBody(props);

        const formatTemperature = (value: number | null): string =>
            typeof value === 'number' ? `${value.toFixed(1)} °C` : '–';

        return (
            <div
                style={{
                    width: '100%',
                    height: '100%',
                    boxSizing: 'border-box',
                    borderRadius: 12,
                    border: '1px solid #e36f1e',
                    background: '#fff',
                    color: '#242424',
                    padding: 16,
                }}
            >
                <h3 style={{ margin: '0 0 16px' }}>
                    {TecalorHeatPumpWidget.t('tecalor_heat_pump')}
                </h3>
                <div style={{ display: 'grid', gap: 8 }}>
                    <div>
                        {TecalorHeatPumpWidget.t('operating_mode')}: {this.state.operatingMode || '–'}
                    </div>
                    <div>
                        {TecalorHeatPumpWidget.t('target_temperature')}: {formatTemperature(this.state.targetTemperature)}
                    </div>
                    <div>
                        {TecalorHeatPumpWidget.t('current_temperature')}: {formatTemperature(this.state.currentTemperature)}
                    </div>
                </div>
            </div>
        );
    }
}
