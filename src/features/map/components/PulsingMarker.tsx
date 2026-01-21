import {Marker} from 'react-map-gl/maplibre';
import {CloudRainWind, Flame, Package} from 'lucide-react';

interface PulsingMarkerProps {
    longitude: number;
    latitude: number;
    type: 'FIRE' | 'FLOOD' | 'MATERIAL';
}

export const PulsingMarker = ({longitude, latitude, type}: PulsingMarkerProps) => {

    // 定義不同類型的顏色配置
    const getConfig = () => {
        switch (type) {
            case 'FIRE':
                return {
                    bg: 'bg-red-500',
                    ping: 'bg-red-400',
                    icon: <Flame className="text-white w-5 h-5" fill="currentColor"/>
                };
            case 'FLOOD':
                return {
                    bg: 'bg-blue-500',
                    ping: 'bg-blue-400',
                    icon: <CloudRainWind className="text-white w-5 h-5" fill="currentColor"/>
                };
            default:
                return {
                    bg: 'bg-green-500',
                    ping: 'bg-green-400',
                    icon: <Package className="text-white w-5 h-5" fill="currentColor"/>
                };
        }
    };

    const config = getConfig();

    return (
        <Marker longitude={longitude} latitude={latitude} anchor="center">
            <div className="relative flex items-center justify-center w-14 h-14">

                {/* opacity-75: 半透明 */}
                <span
                    className={`absolute inline-flex h-full w-full rounded-full opacity-75 animate-pulse ${config.ping}`}></span>

                {/* 內層：靜態的實心圓 */}
                <span
                    className={`relative inline-flex rounded-full h-9 w-9 items-center justify-center shadow-lg border-2 border-white ${config.bg}`}>
          {config.icon}
        </span>

            </div>
        </Marker>
    );
};