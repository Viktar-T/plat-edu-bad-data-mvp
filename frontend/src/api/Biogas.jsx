import { BASE_DEVICE_API } from "./BaseDeviceAPI";
import API_SERVER_URL from "./Server";

export class BiogasAPI extends BASE_DEVICE_API {
    Fetch = async ()=>{
        const res = await fetch(API_SERVER_URL+"/api/summary/biogas?device_id=biogas", {
            method: "GET",
            headers: { "Content-Type": "application/json" },
        });
        this.json = await res.json();
    }
    Temperature = () => getValue("temperature")
}

export async function Biogas() {
    return data;
}
