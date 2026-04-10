import { BASE_DEVICE_API, ReturnInfo } from "./DeviceApi";
import API_SERVER_URL from "./Server";

export class AlgaeFarm2API extends BASE_DEVICE_API {
    Fetch = async ()=>{
        const res = await fetch(API_SERVER_URL+"/api/summary/algae_farm?device_id=big_algy", {
            method: "GET",
            headers: { "Content-Type": "application/json" },
        });
        this.json = await res.json();
    }
    Temperature = () => getValue("temperature");
    Acidity = () => new ReturnInfo()
}

async function AlgaeFarm2() {
    const res = await fetch(API_SERVER_URL+"/api/summary/algae_farm?device_id=big_algy", {
        method: "GET",
        headers: { "Content-Type": "application/json" },
    });
    const data = await res.json();
    return data;
}

