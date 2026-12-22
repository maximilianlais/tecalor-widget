import React from 'react';
import type { RxRenderWidgetProps, RxWidgetInfo, VisRxWidgetProps, VisRxWidgetState } from '@iobroker/types-vis-2';
import type VisRxWidget from '@iobroker/types-vis-2/visRxWidget';

interface TecalorHeatPumpWidgetData {
    operatingModeOid: string;
    hotWaterCurrentTemperatureOid: string;
    hotWaterTargetTemperatureOid: string;
    heatingCurrentTemperatureOid: string;
    heatingTargetTemperatureOid: string;
    supplyTemperatureOid: string;
    returnTemperatureOid: string;
    volumeFlowOid: string;
    electricalPowerOid: string;
    filterChangeOid: string;
    ovenContactOid: string;
    errorCodeOid: string;
}

export interface TecalorHeatPumpWidgetState extends VisRxWidgetState {
    operatingMode: string;
    hotWaterCurrentTemperature: number | null;
    hotWaterTargetTemperature: number | null;
    heatingCurrentTemperature: number | null;
    heatingTargetTemperature: number | null;
    supplyTemperature: number | null;
    returnTemperature: number | null;
    volumeFlow: number | null;
    electricalPower: number | null;
    filterChange: unknown;
    ovenContact: unknown;
    errorCode: unknown;
    writeError: string;
}

const stateIdFields: { name: keyof TecalorHeatPumpWidgetData; label: string }[] = [
    { name: 'operatingModeOid', label: 'operating_mode_state' },
    { name: 'hotWaterCurrentTemperatureOid', label: 'hot_water_current_temperature_state' },
    { name: 'hotWaterTargetTemperatureOid', label: 'hot_water_target_temperature_state' },
    { name: 'heatingCurrentTemperatureOid', label: 'heating_current_temperature_state' },
    { name: 'heatingTargetTemperatureOid', label: 'heating_target_temperature_state' },
    { name: 'supplyTemperatureOid', label: 'supply_temperature_state' },
    { name: 'returnTemperatureOid', label: 'return_temperature_state' },
    { name: 'volumeFlowOid', label: 'volume_flow_state' },
    { name: 'electricalPowerOid', label: 'electrical_power_state' },
    { name: 'filterChangeOid', label: 'filter_change_state' },
    { name: 'ovenContactOid', label: 'oven_contact_state' },
    { name: 'errorCodeOid', label: 'error_code_state' },
];

const toNumber = (value: unknown): number | null => {
    if (typeof value === 'number') {
        return Number.isFinite(value) ? value : null;
    }
    if (typeof value === 'string' && value.trim() !== '') {
        const parsed = Number(value);
        return Number.isFinite(parsed) ? parsed : null;
    }
    return null;
};

const isTrue = (value: unknown): boolean => value === true || value === 1 || value === 'true' || value === '1';
const isFalse = (value: unknown): boolean => value === false || value === 0 || value === 'false' || value === '0';

export default class TecalorHeatPumpWidget extends (window.visRxWidget as typeof VisRxWidget)<
    TecalorHeatPumpWidgetData,
    TecalorHeatPumpWidgetState
> {
    static adapter: string;

    private readonly hotWaterTargetInput = React.createRef<HTMLInputElement>();
    private readonly heatingTargetInput = React.createRef<HTMLInputElement>();
    private readonly operatingModeInput = React.createRef<HTMLInputElement>();

    constructor(props: VisRxWidgetProps) {
        super(props);
        this.state = {
            ...this.state,
            operatingMode: '',
            hotWaterCurrentTemperature: null,
            hotWaterTargetTemperature: null,
            heatingCurrentTemperature: null,
            heatingTargetTemperature: null,
            supplyTemperature: null,
            returnTemperature: null,
            volumeFlow: null,
            electricalPower: null,
            filterChange: undefined,
            ovenContact: undefined,
            errorCode: undefined,
            writeError: '',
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
                    fields: stateIdFields.map(({ name, label }) => ({ name, label, type: 'id' as const })),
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
        return id ? this.state.values[`${id}.val`] : undefined;
    }

    propertiesUpdate(): void {
        const data = this.state.rxData;
        this.setState({
            operatingMode: String(this.readValue(data.operatingModeOid) ?? ''),
            hotWaterCurrentTemperature: toNumber(this.readValue(data.hotWaterCurrentTemperatureOid)),
            hotWaterTargetTemperature: toNumber(this.readValue(data.hotWaterTargetTemperatureOid)),
            heatingCurrentTemperature: toNumber(this.readValue(data.heatingCurrentTemperatureOid)),
            heatingTargetTemperature: toNumber(this.readValue(data.heatingTargetTemperatureOid)),
            supplyTemperature: toNumber(this.readValue(data.supplyTemperatureOid)),
            returnTemperature: toNumber(this.readValue(data.returnTemperatureOid)),
            volumeFlow: toNumber(this.readValue(data.volumeFlowOid)),
            electricalPower: toNumber(this.readValue(data.electricalPowerOid)),
            filterChange: this.readValue(data.filterChangeOid),
            ovenContact: this.readValue(data.ovenContactOid),
            errorCode: this.readValue(data.errorCodeOid),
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

    private writeState(id: string, rawValue: string, numeric: boolean): void {
        if (!id || (numeric && rawValue.trim() === '')) {
            this.setState({ writeError: TecalorHeatPumpWidget.t('invalid_value') });
            return;
        }

        const shouldWriteNumber = numeric || typeof this.readValue(id) === 'number';
        const value = shouldWriteNumber ? Number(rawValue) : rawValue.trim();
        if (typeof value === 'number' && !Number.isFinite(value)) {
            this.setState({ writeError: TecalorHeatPumpWidget.t('invalid_value') });
            return;
        }

        try {
            this.props.context.socket.setState(id, value);
            this.setState({ writeError: '' });
        } catch (error) {
            this.setState({
                writeError: error instanceof Error ? error.message : TecalorHeatPumpWidget.t('write_failed'),
            });
        }
    }

    private formatTemperature(value: number | null): string {
        return value === null ? '–' : `${value.toFixed(1)} °C`;
    }

    private renderSetting(
        label: string,
        id: string,
        ref: React.RefObject<HTMLInputElement | null>,
        value: string,
        numeric: boolean,
    ): React.JSX.Element {
        const disabled = !this.props.runtime || !id;
        return (
            <label style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <span>{label}</span>
                <input
                    key={`${id}:${value}`}
                    ref={ref}
                    type={numeric ? 'number' : 'text'}
                    defaultValue={value}
                    step={numeric ? '0.5' : undefined}
                    disabled={disabled}
                    aria-label={label}
                    style={{ minWidth: 0, width: 76 }}
                />
                <button
                    type="button"
                    disabled={disabled}
                    onClick={() => this.writeState(id, ref.current?.value ?? '', numeric)}
                >
                    {TecalorHeatPumpWidget.t('set')}
                </button>
            </label>
        );
    }

    renderWidgetBody(props: RxRenderWidgetProps): React.JSX.Element {
        super.renderWidgetBody(props);

        const data = this.state.rxData;
        const thermalPower =
            this.state.supplyTemperature !== null &&
            this.state.returnTemperature !== null &&
            this.state.volumeFlow !== null
                ? 0.0697 * this.state.volumeFlow * (this.state.supplyTemperature - this.state.returnTemperature)
                : null;
        const cop =
            thermalPower !== null && thermalPower > 0 && this.state.electricalPower !== null && this.state.electricalPower > 0
                ? thermalPower / this.state.electricalPower
                : null;
        const hasErrorCode =
            this.state.errorCode !== undefined &&
            this.state.errorCode !== null &&
            this.state.errorCode !== '' &&
            this.state.errorCode !== 0 &&
            this.state.errorCode !== '0';
        const statusStatesConfigured = Boolean(data.filterChangeOid && data.ovenContactOid && data.errorCodeOid);
        const statusValuesAvailable =
            this.state.filterChange !== undefined &&
            this.state.filterChange !== null &&
            this.state.ovenContact !== undefined &&
            this.state.ovenContact !== null &&
            this.state.errorCode !== undefined &&
            this.state.errorCode !== null;

        return (
            <div
                style={{
                    width: '100%',
                    height: '100%',
                    boxSizing: 'border-box',
                    overflow: 'auto',
                    borderRadius: 12,
                    border: '1px solid #e36f1e',
                    background: '#fff',
                    color: '#242424',
                    padding: 16,
                    fontFamily: 'sans-serif',
                }}
            >
                <h3 style={{ margin: '0 0 16px' }}>{TecalorHeatPumpWidget.t('tecalor_heat_pump')}</h3>
                <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 8 }}>
                    <div>
                        {TecalorHeatPumpWidget.t('hot_water_temperature')}: {this.formatTemperature(this.state.hotWaterCurrentTemperature)}
                    </div>
                    <div>
                        {TecalorHeatPumpWidget.t('hot_water_target')}: {this.formatTemperature(this.state.hotWaterTargetTemperature)}
                    </div>
                    <div>
                        {TecalorHeatPumpWidget.t('heating_temperature')}: {this.formatTemperature(this.state.heatingCurrentTemperature)}
                    </div>
                    <div>
                        {TecalorHeatPumpWidget.t('heating_target')}: {this.formatTemperature(this.state.heatingTargetTemperature)}
                    </div>
                    <div>
                        {TecalorHeatPumpWidget.t('supply_temperature')}: {this.formatTemperature(this.state.supplyTemperature)}
                    </div>
                    <div>
                        {TecalorHeatPumpWidget.t('return_temperature')}: {this.formatTemperature(this.state.returnTemperature)}
                    </div>
                    <div>
                        {TecalorHeatPumpWidget.t('volume_flow')}: {this.state.volumeFlow === null ? '–' : `${this.state.volumeFlow.toFixed(1)} l/min`}
                    </div>
                    <div>
                        {TecalorHeatPumpWidget.t('electrical_power')}: {this.state.electricalPower === null ? '–' : `${this.state.electricalPower.toFixed(2)} kW`}
                    </div>
                    <div>
                        {TecalorHeatPumpWidget.t('current_cop')}: {cop === null ? '–' : cop.toFixed(2)}
                    </div>
                </section>

                <section style={{ display: 'grid', gap: 8, marginTop: 16 }}>
                    <h4 style={{ margin: 0 }}>{TecalorHeatPumpWidget.t('settings')}</h4>
                    {this.renderSetting(
                        TecalorHeatPumpWidget.t('hot_water_target_setting'),
                        data.hotWaterTargetTemperatureOid,
                        this.hotWaterTargetInput,
                        this.state.hotWaterTargetTemperature?.toString() ?? '',
                        true,
                    )}
                    {this.renderSetting(
                        TecalorHeatPumpWidget.t('heating_target_setting'),
                        data.heatingTargetTemperatureOid,
                        this.heatingTargetInput,
                        this.state.heatingTargetTemperature?.toString() ?? '',
                        true,
                    )}
                    {this.renderSetting(
                        TecalorHeatPumpWidget.t('operating_mode'),
                        data.operatingModeOid,
                        this.operatingModeInput,
                        this.state.operatingMode,
                        false,
                    )}
                    {this.state.writeError && <div role="alert">{this.state.writeError}</div>}
                </section>

                <section style={{ display: 'grid', gap: 4, marginTop: 16 }} aria-live="polite">
                    <h4 style={{ margin: 0 }}>{TecalorHeatPumpWidget.t('status')}</h4>
                    {isTrue(this.state.filterChange) && <div>{TecalorHeatPumpWidget.t('filter_change_required')}</div>}
                    {isFalse(this.state.ovenContact) && <div>{TecalorHeatPumpWidget.t('oven_contact_open')}</div>}
                    {hasErrorCode && (
                        <div>
                            {TecalorHeatPumpWidget.t('heat_pump_error')}: {String(this.state.errorCode)}
                        </div>
                    )}
                    {statusStatesConfigured &&
                        statusValuesAvailable &&
                        !isTrue(this.state.filterChange) &&
                        !isFalse(this.state.ovenContact) &&
                        !hasErrorCode && (
                        <div>{TecalorHeatPumpWidget.t('no_active_warnings')}</div>
                        )}
                </section>
            </div>
        );
    }
}
