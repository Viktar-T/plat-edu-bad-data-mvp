import { SVGOverlay } from "react-leaflet";
import { useNavigate } from "react-router-dom";

const RoomsData = [
    { pos:[325, 931], size:[195, 318.31096375432344], room: "112" },
    { pos:[704.8, 1170], size:[235.7, 175.7], room: "LABEL" },
    { pos:[943, 1170], size:[130.5, 129.5], room:"LABEL" },
    { pos:[1075.5, 1170], size:[369.8348422285371, 170.7], room:"LABEL", opacity: 0.77 },
    { pos:[531, 505], size:[304, 162.5], room:"LABEL" }
]

const url = "/room/"

export function GetRoomsOverlay() {
    const navigate = useNavigate();

    return Object.entries(RoomsData).map(info => {
        const key = info[0]
        const data = info[1]
        return (
            <SVGOverlay
                attributes={{
                    viewBox: `0 0 ${data.size[0]} ${data.size[1]}`,
                    pointerEvents: "all"
                }}
                bounds={[
                    [data.pos[1], data.pos[0]],
                    [data.pos[1] - data.size[1], data.pos[0] + data.size[0]],
                ]}
                key={key}
                interactive={true}
                eventHandlers={{
                    click: ()=>{
                        navigate(url + data.room);
                    }
                }}
                className="roomMarker">
                    <rect width={data.size[0]} height={data.size[1]} x={0} y={0} className="bg" fillOpacity={data.opacity}/>
                    <text x={(data.size[0] / 2)} y={(data.size[1] / 2)} className="name" textAnchor="middle" alignmentBaseline="central" style={{fontSize: "52px"}}>{data.room}</text>  {/* ROOM DISPLAY TEXT */}
            </SVGOverlay>)
    })
}