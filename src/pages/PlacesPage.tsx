import React from 'react';
import styled from 'styled-components';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { places } from '../data/places';
import { AmbientSphere } from '../components/AmbientSphere';

// Red pin icon (smaller)
const redIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-red.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
  iconSize: [18, 30],
  iconAnchor: [9, 30],
  popupAnchor: [1, -24],
  shadowSize: [30, 30],
});

const cartoApiKey = process.env.CARTO_API_KEY || '';
const cartoTileUrl =
  `https://{s}.basemaps.cartocdn.com/rastertiles/light_all/{z}/{x}/{y}.png` +
  `?key=${encodeURIComponent(cartoApiKey)}`;

const PageWrapper = styled.main`
  position: relative;
  isolation: isolate;
  overflow: hidden;
  min-height: calc(100svh - 190px);
  display: flex;
  flex-direction: column;
  color: #151519;
  background: #ffffff;
`;

const TitleBar = styled.div`
  position: relative;
  z-index: 1;
  padding: 94px 32px 18px;
  text-align: center;
`;

const Title = styled.h1`
  font-size: clamp(32px, 6vw, 48px);
  font-weight: 700;
  letter-spacing: -1px;
  color: #151519;
  margin-bottom: 8px;
`;

const Subtitle = styled.p`
  font-size: 18px;
  font-weight: 300;
  color: #595961;
`;

const MapWrapper = styled.div`
  position: relative;
  z-index: 1;
  height: clamp(320px, 48vh, 460px);
  min-height: 320px;
  margin: 0 32px 32px;
  border-radius: 12px;
  overflow: hidden;
  border: 1px solid #dedee3;

  @media (max-width: 640px) {
    margin: 0 20px 32px;
  }

  .leaflet-container {
    height: 100%;
    min-height: 320px;
    background: #f7f7f9;
  }

  .leaflet-popup-content-wrapper {
    background: #ffffff;
    color: #151519;
    border-radius: 8px;
    box-shadow: 0 4px 20px rgba(21, 21, 25, 0.15);
  }

  .leaflet-popup-tip {
    background: #ffffff;
  }

  .leaflet-popup-content {
    margin: 12px 16px;
    font-family: 'Inter', sans-serif;
  }
`;

const PopupName = styled.h3`
  font-size: 16px;
  font-weight: 600;
  margin: 0 0 6px;
  color: #151519;
`;

const PopupDescription = styled.p`
  font-size: 14px;
  font-weight: 300;
  line-height: 1.5;
  margin: 0;
  color: #595961;
`;

const PopupImage = styled.img`
  width: 100%;
  max-width: 200px;
  height: auto;
  border-radius: 6px;
  margin-bottom: 8px;
  display: block;
`;

export const PlacesPage: React.FC = () => {
  return (
    <PageWrapper data-light-page data-placespage>
      <AmbientSphere />
      <TitleBar>
        <Title>Places I've Visited</Title>
        <Subtitle>Pins on a map — stories behind each one.</Subtitle>
      </TitleBar>
      <MapWrapper>
        <MapContainer
          center={[40, -30]}
          zoom={3}
          minZoom={3}
          maxZoom={12}
          maxBounds={[[-85, -180], [85, 180]]}
          maxBoundsViscosity={1.0}
          scrollWheelZoom={true}
          worldCopyJump={false}
          style={{ height: '100%', minHeight: '320px' }}
        >
          {/* CARTO light basemap authenticated with the deployment API key. */}
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
            url={cartoTileUrl}
            noWrap={true}
          />
          {places.map((place) => (
            <Marker key={place.id} position={[place.lat, place.lng]} icon={redIcon}>
              <Popup>
                {place.image && <PopupImage src={place.image} alt={place.name} />}
                <PopupName>{place.name}</PopupName>
                <PopupDescription>{place.description}</PopupDescription>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </MapWrapper>
    </PageWrapper>
  );
};
