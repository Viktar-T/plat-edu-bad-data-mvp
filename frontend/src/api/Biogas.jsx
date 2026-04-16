import { BASE_DEVICE_API, ReturnInfo } from "./BaseDeviceAPI";
import API_SERVER_URL from "./Server";

export class BiogasAPI extends BASE_DEVICE_API {
    Fetch = async () => {
        const res = await fetch(API_SERVER_URL+"/api/summary/biogas?device_id=biogas", {
            method: "GET",
            headers: { "Content-Type": "application/json" },
        });
        this.json = await res.json();
    }
    Temperature = () => new ReturnInfo("Temperatura", getValue("temperature"),"℃")
    Acidity = () => new ReturnInfo("pH", getValue("ph"), "ph")
    GasFlowRate = () => new ReturnInfo("Przepływ gazu", getValue("gas_flow_rate"), "m³/h")
    MethaneConcentration = () => new ReturnInfo("Stężenie metanu", getValue("methane_concentration"), "%")
    Pressure = () => new ReturnInfo("Ciśnienie", getValue("pressure"), "bar")
    EnergyContent = () => new ReturnInfo("Zawartość energii", getValue("energy_content"), "kWh/m³")
}

export async function Biogas() {
    return data;
}
