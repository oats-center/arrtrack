import type { Dayjs } from 'dayjs';
// The legacy OADA API returns timestamp-keyed tracks, unlike the newer CSV app.
export type Point = { lat: number; lon: number; speed: number; time: string | number };
export type Track = Record<string, Point>;
export type VehicleDayTrack = { tracks: Record<string, Track> };
export type VehicleDayTracks = Record<string, VehicleDayTrack>;
export type DayTracks = Record<string, VehicleDayTracks>;
import type { Position } from 'geojson';

export type GeoJSONLineProps = {
  vehicleid: string,
  maxspeed: number,
  minspeed: number,
  speedbucket: number,
  mph: number,
  time: Dayjs,
  color: string,
};

export type GeoJSONVehicleFeature = GeoJSON.Feature<GeoJSON.LineString, GeoJSONLineProps>;
export type GeoJSONAllVehicles = {
  type: 'FeatureCollection',
  features: GeoJSONVehicleFeature[],
};


export type GeoJSONVehicleMarkerProps = GeoJSONLineProps & { 
  point: Position,
}

export type GeoJSONVehicleMarkerFeature = GeoJSON.Feature<GeoJSON.Point, GeoJSONVehicleMarkerProps>;
export type GeoJSONVehicleMarkers = {
  type: 'FeatureCollection',
  features: GeoJSONVehicleMarkerFeature[],
};
