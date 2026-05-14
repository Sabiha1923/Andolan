import React, { useState, useEffect, useRef } from 'react';
import { APIProvider, Map, AdvancedMarker, Pin, InfoWindow, useAdvancedMarkerRef, useMap, useMapsLibrary, ControlPosition, MapControl } from '@vis.gl/react-google-maps';
import { PROTESTS } from '@/src/data';
import { Protest } from '@/src/types';
import { MapPin, Calendar, Info, Navigation, Search, Activity } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { motion, AnimatePresence } from 'motion/react';

const API_KEY = process.env.GOOGLE_MAPS_PLATFORM_KEY || '';
const hasValidKey = Boolean(API_KEY) && API_KEY !== 'YOUR_API_KEY';

interface ProtestMarkerProps {
  protest: Protest;
  onSelect: (p: Protest) => void;
  key?: string | number;
}

function ProtestMarker({ protest, onSelect }: ProtestMarkerProps) {
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [isOpen, setIsOpen] = useState(false);

  const colors = {
    education: '#2563eb', // blue-600
    unemployment: '#dc2626', // red-600
    other: '#d97706', // amber-600
  };

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={{ lat: protest.location.lat, lng: protest.location.lng }}
        onClick={() => setIsOpen(true)}
      >
        <div className="relative group">
          <div className="w-10 h-10 bg-white rounded-2xl flex items-center justify-center shadow-xl border-2 border-white transition-transform group-hover:scale-110">
            <div className="w-6 h-6 rounded-lg" style={{ backgroundColor: colors[protest.topic] }} />
          </div>
          <div className={cn(
            "absolute -top-1 -right-1 w-3 h-3 rounded-full border-2 border-white",
            protest.status === 'ongoing' ? 'bg-green-500 animate-pulse' : 'bg-slate-300'
          )} />
        </div>
      </AdvancedMarker>
      {isOpen && (
        <InfoWindow anchor={marker} onCloseClick={() => setIsOpen(false)}>
          <div className="p-4 min-w-[240px] max-w-[320px] font-sans">
            <div className="flex items-center gap-2 mb-3">
              <span className={cn(
                "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest text-white",
                protest.topic === 'education' ? 'bg-blue-600' : 'bg-red-600'
              )}>
                {protest.topic}
              </span>
              <span className={cn(
                "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest",
                protest.status === 'ongoing' ? 'bg-green-50 text-green-600' : 'bg-slate-100 text-slate-500'
              )}>
                {protest.status}
              </span>
            </div>
            <h4 className="font-black text-slate-900 text-lg mb-2 leading-tight uppercase tracking-tight">{protest.title}</h4>
            <div className="flex items-center gap-2 text-xs font-bold text-slate-400 mb-4 uppercase tracking-widest">
              <MapPin size={12} className="text-red-600" />
              {protest.location.city}
            </div>
            <button 
              onClick={() => {
                setIsOpen(false);
                onSelect(protest);
              }}
              className="w-full py-3 bg-slate-900 text-white rounded-xl text-xs font-bold hover:bg-red-600 transition-all flex items-center justify-center gap-2 uppercase tracking-widest shadow-lg shadow-slate-100"
            >
              <Info size={14} />
              Learn More
            </button>
          </div>
        </InfoWindow>
      )}
    </>
  );
}

const PlaceAutocomplete = ({ onPlaceSelect }: { onPlaceSelect: (place: google.maps.places.PlaceResult) => void }) => {
  const [placeAutocomplete, setPlaceAutocomplete] = useState<google.maps.places.Autocomplete | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const places = useMapsLibrary('places');

  useEffect(() => {
    if (!places || !inputRef.current) return;
    const options = {
      componentRestrictions: { country: 'in' },
      fields: ['geometry', 'name', 'formatted_address'],
    };
    setPlaceAutocomplete(new places.Autocomplete(inputRef.current, options));
  }, [places]);

  useEffect(() => {
    if (!placeAutocomplete) return;
    placeAutocomplete.addListener('place_changed', () => {
      onPlaceSelect(placeAutocomplete.getPlace());
    });
  }, [onPlaceSelect, placeAutocomplete]);

  return (
    <div className="relative w-[300px] sm:w-[400px] ml-4 mt-4">
      <div className="relative">
        <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
        <input
          ref={inputRef}
          className="w-full pl-14 pr-6 py-4 bg-white rounded-3xl shadow-2xl focus:ring-4 focus:ring-red-100 outline-none transition-all placeholder:text-slate-300 font-bold text-slate-900 border-none"
          placeholder="Search locations in India..."
        />
      </div>
    </div>
  );
};

export default function ProtestMap() {
  const [selectedProtest, setSelectedProtest] = useState<Protest | null>(null);
  const [searchMarker, setSearchMarker] = useState<google.maps.LatLngLiteral | null>(null);
  const [mapCenter, setMapCenter] = useState({ lat: 20.5937, lng: 78.9629 });
  const [mapZoom, setMapZoom] = useState(5);

  const handlePlaceSelect = (place: google.maps.places.PlaceResult) => {
    if (place.geometry?.location) {
      const location = {
        lat: place.geometry.location.lat(),
        lng: place.geometry.location.lng(),
      };
      setSearchMarker(location);
      setMapCenter(location);
      setMapZoom(15);
    }
  };

  if (!hasValidKey) {
    return (
      <section id="map" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-xl mx-auto bg-white p-12 rounded-[3rem] shadow-2xl border border-slate-100">
            <div className="w-16 h-16 bg-red-50 text-red-600 rounded-2xl flex items-center justify-center mx-auto mb-8">
              <MapPin size={32} />
            </div>
            <h2 className="text-3xl font-black text-slate-900 mb-4 tracking-tight uppercase">Map Integration Required</h2>
            <p className="text-slate-500 mb-8 font-medium leading-relaxed">
              To visualize the movements across the country, we need to activate the ground mapping system.
            </p>
            <div className="p-6 bg-slate-50 rounded-2xl text-[10px] font-bold uppercase tracking-widest text-slate-400">
              Setup API Key to enable Ground Zero reports
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="map" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 mb-16 px-6">
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-50 border border-red-100 mb-4">
              <Activity size={14} className="text-red-600 animate-pulse" />
              <span className="text-[10px] font-bold text-red-600 uppercase tracking-widest">Ground Intel</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight uppercase">Ground Zero</h2>
            <p className="text-lg text-slate-500 mt-2 font-medium">Tracking the physical manifestations of dissent.</p>
          </div>
          <div className="flex items-center gap-4 bg-white p-2 rounded-2xl shadow-sm border border-slate-100">
            <div className="px-4 py-2 bg-slate-50 rounded-xl text-[10px] font-bold text-slate-400 uppercase tracking-widest"> Ongoing: <span className="text-slate-900">12</span></div>
            <div className="px-4 py-2 bg-slate-50 rounded-xl text-[10px] font-bold text-slate-400 uppercase tracking-widest"> Cities: <span className="text-slate-900">42</span></div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 h-[600px] rounded-[3rem] overflow-hidden shadow-2xl border-4 border-white bg-white relative">
            <APIProvider apiKey={API_KEY} version="weekly" libraries={['places']}>
              <Map
                center={mapCenter}
                zoom={mapZoom}
                onCenterChanged={(e) => setMapCenter(e.detail.center)}
                onZoomChanged={(e) => setMapZoom(e.detail.zoom)}
                mapId="PROTEST_TRACKER_MAP"
                internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
                style={{ width: '100%', height: '100%' }}
                disableDefaultUI={false}
              >
                <MapControl position={ControlPosition.TOP_LEFT}>
                  <PlaceAutocomplete onPlaceSelect={handlePlaceSelect} />
                </MapControl>
                {PROTESTS.map(p => (
                  <ProtestMarker key={p.id} protest={p} onSelect={(protest) => setSelectedProtest(protest)} />
                ))}
                {searchMarker && (
                  <AdvancedMarker position={searchMarker}>
                    <div className="w-10 h-10 rounded-2xl bg-slate-900 border-4 border-white flex items-center justify-center shadow-2xl">
                      <Search className="text-white" size={16} />
                    </div>
                  </AdvancedMarker>
                )}
              </Map>
            </APIProvider>
          </div>

          <div className="flex flex-col gap-6 overflow-y-auto max-h-[600px] pr-4 custom-scrollbar lg:py-4">
            {PROTESTS.map((protest) => (
              <motion.div
                key={protest.id}
                whileHover={{ scale: 1.02 }}
                onClick={() => {
                  setSelectedProtest(protest);
                  setMapCenter({ lat: protest.location.lat, lng: protest.location.lng });
                  setMapZoom(14);
                }}
                className={cn(
                  "p-8 rounded-[2rem] border transition-all cursor-pointer relative group flex flex-col h-fit",
                  selectedProtest?.id === protest.id 
                    ? "bg-white border-red-100 shadow-xl ring-2 ring-red-50" 
                    : "bg-white/50 border-slate-100 hover:bg-white"
                )}
              >
                <div className="flex justify-between items-start mb-4">
                  <span className={cn(
                    "px-3 py-1 rounded-full text-[8px] font-bold uppercase tracking-widest",
                    protest.topic === 'education' ? 'bg-blue-50 text-blue-600' : 'bg-red-50 text-red-600'
                  )}>
                    {protest.topic}
                  </span>
                  <span className="text-[10px] font-bold text-slate-300 uppercase tracking-widest">#{protest.id}</span>
                </div>
                
                <h4 className="font-black text-slate-900 text-xl mb-4 leading-tight group-hover:text-red-600 transition-colors uppercase tracking-tight">
                  {protest.title}
                </h4>
                
                <div className="flex flex-wrap items-center gap-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                  <div className="flex items-center gap-1.5">
                    <MapPin size={12} className="text-red-600" />
                    {protest.location.city}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Calendar size={12} className="text-red-600" />
                    {protest.date}
                  </div>
                </div>

                <AnimatePresence>
                  {selectedProtest?.id === protest.id && (
                    <motion.div 
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="pt-6 mt-6 border-t border-slate-100"
                    >
                      <p className="text-slate-600 leading-relaxed mb-6 font-medium">
                        {protest.description}
                      </p>
                      <div className="flex gap-3">
                        <button className="flex-1 py-4 bg-slate-900 text-white rounded-2xl font-bold text-xs tracking-widest hover:bg-red-600 transition-all uppercase shadow-lg shadow-slate-100">
                          Request Updates
                        </button>
                        <a 
                          href={`https://www.google.com/maps/search/?api=1&query=${protest.location.lat},${protest.location.lng}`}
                          target="_blank"
                          rel="noreferrer"
                          className="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-400 hover:text-red-600 transition-colors"
                        >
                          <Navigation size={18} />
                        </a>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
