import { AlgaeFarm2API } from "./AlgaeFarm2";
import { BiogasAPI } from "./Biogas";
import API_SERVER_URL from "./Server";

export class BASE_DEVICE_API {
    json = {}
    getValue = (field) => {
        if (!this.json || typeof this.json !== 'object' || Object.keys(this.json).length === 0) {
            return "N/A";
        }
        // Check if the field exists and has _value property
        if (this.json[field] && typeof this.json[field] === 'object' && '_value' in this.json[field]) {
            return this.json[field]._value;
        }
        // Fallback: check if field exists directly
        if (field in this.json) {
            return this.json[field];
        }
        return "N/A";
    };
    Fetch = async () => false
    /**
     * @returns {ReturnInfo | false}
     */
    WindSpeed = () => false
    /**
     * @returns {ReturnInfo | false}
     */
    RotorSpeed = () => false
    /**
     * @returns {ReturnInfo | false}
     */
    PowerOutput = () => false
    /**
     * @returns {ReturnInfo | false}
     */
    BladePitch = () => false
    /**
     * @returns {ReturnInfo | false}
     */
    Efficiency = () => false
    /**
     * @returns {ReturnInfo | false}
     */
    Irridiance = () => false
    /**
     * @returns {ReturnInfo | false}
     */
    Voltage = () => false
    /**
     * @returns {ReturnInfo | false}
     */
    Temperature = () => false
    /**
     * @returns {ReturnInfo | false}
     */
    Current = () => false
    /**
     * @returns {ReturnInfo | false}
     */
    Acidity = () => false
    /**
     * @returns {ReturnInfo | false}
     */
    GasFlowRate = () => false
    /**
     * @returns {ReturnInfo | false}
     */
    MethaneConcentration = () => false
    /**
     * @returns {ReturnInfo | false}
     */
    Pressure = () => false
    /**
     * @returns {ReturnInfo | false}
     */
    EnergyContent = () => false
    /**
     * @returns {ReturnInfo | false}
     */
    Nitrogen = () => false
    /**
     * @returns {ReturnInfo | false}
     */
    Phosphorus = () => false
    /**
     * @returns {ReturnInfo | false}
     */
    Torque = () => false
}

export class ReturnInfo {
    label = '';
    value = 0;
    unit = '';

    constructor (label, val, unit) {
        this.label = label;
        this.value = val;
        this.unit = unit;
    }
}

export function fetchDevice(id) {
    let baseAPI = new BASE_DEVICE_API();
    switch (id) {
        case "algae-farm-2-simulation":
            baseAPI = new AlgaeFarm2API();
            break;
        case "biogas-plant-simulation":
            baseAPI = new BiogasAPI();
            break;
        default:
            break;
    }
    return baseAPI
}

const api= fetchDevice("biogas-plant-simulation")
api.Fetch();
api.Acidity()