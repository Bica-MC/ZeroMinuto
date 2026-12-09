import React, { useEffect, useRef } from 'react';
import L from 'leaflet';

export default function InteractiveMap({ establishments, selectedCity, onSelectStore }) {
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markersLayerRef = useRef(null);

  useEffect(() => {
    if (!mapContainerRef.current || mapInstanceRef.current) return;

    const map = L.map(mapContainerRef.current, {
      center: [-30.102, -51.455], // Centro entre Guaíba e Eldorado do Sul
      zoom: 12,
      zoomControl: true
    });

    // Tiles escuros CartoDB Dark Matter (gratuito e sem chave API)
    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; OpenStreetMap &copy; CARTO | ZEROMINUTO',
      subdomains: 'abcd',
      maxZoom: 19
    }).addTo(map);

    markersLayerRef.current = L.layerGroup().addTo(map);
    mapInstanceRef.current = map;

    return () => {
      map.remove();
      mapInstanceRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapInstanceRef.current;
    const layer = markersLayerRef.current;
    if (!map || !layer) return;

    layer.clearLayers();

    if (selectedCity === 'Guaíba') {
      map.setView([-30.1138, -51.3250], 14);
    } else if (selectedCity === 'Eldorado do Sul') {
      map.setView([-30.0847, -51.6186], 14);
    } else {
      map.setView([-30.102, -51.455], 12);
    }

    establishments.forEach((store) => {
      const customIcon = L.divIcon({
        className: 'custom-zm-pin',
        html: `
          <div style="
            background: ${store.isOpen ? '#E50914' : '#3f3f46'};
            color: #fff;
            border: 2px solid #ffffff;
            border-radius: 9999px;
            width: 34px;
            height: 34px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-weight: 900;
            font-size: 12px;
            box-shadow: 0 4px 14px rgba(229, 9, 20, 0.55);
          ">Z0</div>
        `,
        iconSize: [34, 34],
        iconAnchor: [17, 17]
      });

      const marker = L.marker([store.lat, store.lng], { icon: customIcon });
      marker.bindPopup(`
        <div style="min-width: 190px; padding: 4px;">
          <div style="font-size: 11px; color: #E50914; font-weight: 700; text-transform: uppercase;">${store.category} • ${store.city}</div>
          <div style="font-size: 14px; font-weight: 800; margin: 2px 0;">${store.name}</div>
          <div style="font-size: 12px; color: #A1A1AA;">⭐ ${store.rating} • ${store.deliveryTime}</div>
          <div style="font-size: 11px; margin-top: 4px; color: ${store.isOpen ? '#4ade80' : '#f87171'};">
            ${store.isOpen ? '● Aberto agora' : '● Fechado no momento'}
          </div>
        </div>
      `);

      marker.on('click', () => {
        if (onSelectStore) onSelectStore(store);
      });

      marker.addTo(layer);
    });
  }, [establishments, selectedCity, onSelectStore]);

  return (
    <div className="relative w-full h-[380px] rounded-2xl overflow-hidden border border-[#27272A] shadow-2xl">
      <div ref={mapContainerRef} className="w-full h-full z-10" />
      <div className="absolute bottom-3 left-3 z-20 bg-[#0A0A0A]/90 backdrop-blur border border-[#27272A] px-3 py-1.5 rounded-xl text-xs flex items-center gap-3">
        <span className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#E50914]" /> Aberto
        </span>
        <span className="flex items-center gap-1.5 text-[#A1A1AA]">
          <span className="w-2.5 h-2.5 rounded-full bg-zinc-600" /> Fechado
        </span>
      </div>
    </div>
  );
}
