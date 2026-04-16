import { BASE_DEVICE_API } from "./BaseDeviceAPI";
import { AlgaeFarm2API } from "./AlgaeFarm2"
import { BiogasAPI } from "./Biogas";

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