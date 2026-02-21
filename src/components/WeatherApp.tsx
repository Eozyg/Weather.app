import React, { useEffect, useMemo, useState } from 'react';
import '../styles/global.css';
import { SunIcon, CloudIcon, RainIcon, LinkedInIcon } from './icons';




type Location = {
  name: string;
  admin1?: string;
  latitude: number;
  longitude: number;
  country_code: string;
};

type CurrentWeather = {
  temperature: number;
  windspeed: number;
  weathercode: number;
};

type DailyForecast = {
  date: string;
  tmax: number;
  tmin: number;
  precip: number;
  weathercode: number;
};
type WeatherResult = {
  location: Location;
  current: CurrentWeather;
  forecast: DailyForecast[];
};

function buildRecommendation(current: CurrentWeather | null, locationName: string): string {
  if (!current) return '';
  const t = Math.round(current.temperature);
  const code = current.weathercode;
  const warmClear = code === 0 || [1, 2, 3].includes(code);
  const rainy = [51, 53, 55, 61, 63, 65, 80, 81, 82].includes(code);
  const storm = [95, 96, 99].includes(code);
  const snow = [71, 73, 75, 77, 85, 86].includes(code);

  if (warmClear && t >= 20 && t <= 28) {
    return `Hoy por la tarde va a hacer ${t}° en ${locationName} y es ideal para ir a tomar unos mates a la plaza o salir a hacer actividad física.`;
  }
  if (warmClear && t > 28 && t <= 34) {
    return `En ${locationName} la tarde va a estar pesada, con unos ${t}°. Buscá sombra, hidratate bien y si salís a hacer ejercicio que sea suave y a última hora.`;
  }
  if (t > 34) {
    return `En ${locationName} el calor va a ser intenso, alrededor de ${t}°. Mejor priorizar lugares frescos, mucha agua y actividades tranquilas bajo techo.`;
  }
  if (rainy && t >= 18) {
    return `En ${locationName} se esperan unos ${t}° con lluvia. Buen clima para unos mates bajo techo, una buena serie o ponerse al día con algo pendiente. No te olvides del paraguas si salís.`;
  }
  if (rainy && t < 18) {
    return `En ${locationName} va a hacer unos ${t}° y llover. Ideal para quedarse adentro, abrigado, con algo calentito y mates o café.`;
  }
  if (storm) {
    return `En ${locationName} se pronostican tormentas con unos ${t}°. Lo mejor es evitar estar al aire libre mucho tiempo y priorizar lugares seguros y techados.`;
  }
  if (snow) {
    return `En ${locationName} el día va a estar invernal, alrededor de ${t}° y con nieve o aguanieve. Abrigo en capas, buen calzado y planes tranquilos son la mejor opción.`;
  }
  if (t >= 15 && t < 20) {
    return `En ${locationName} va a hacer unos ${t}°, clima templado ideal para caminar un rato, pasear con el perro o tomar mates al aire libre con un abrigo liviano.`;
  }
  if (t >= 8 && t < 15) {
    return `En ${locationName} el día va a estar fresco, cerca de ${t}°. Sumá una camperita o buzo si salís y unas buenas medias para no pasar frío.`;
  }
  if (t < 8) {
    return `En ${locationName} el frío se va a sentir, con unos ${t}°. Abrigo en serio, algo calentito para tomar y actividades puertas adentro son la jugada ganadora.`;
  }
  return '';
}

function WeatherIcon({ code, className = 'w-10 h-10' }: { code: number; className?: string }) {
  // Map Open‑Meteo weather codes to simple icons
  const icon = useMemo(() => {
    if (code === 0) return <SunIcon className={className} />; // Clear
    if ([1, 2, 3, 45, 48].includes(code)) return <CloudIcon className={className} />; // Cloudy/Fog
    if ([51, 53, 55, 61, 63, 65, 80, 81, 82].includes(code)) return <RainIcon className={className} />; // Drizzle/Rain
    if ([56, 57, 66, 67].includes(code)) return <RainIcon className={className} />; // Freezing drizzle/rain
    if ([71, 73, 75, 77, 85, 86].includes(code)) return <CloudIcon className={className} />; // Snow → show cloud
    if ([95, 96, 99].includes(code)) return <RainIcon className={className} showLightning={true} />; // Thunder
    return <CloudIcon className={className} />;
  }, [code, className]);
  return icon;
}
const PROVINCES = [
  { name: 'Buenos Aires', capital: 'La Plata', cities: ['CABA', 'Tigre', 'Adrogué', 'Morón', 'Junín', 'Lomas de Zamora'] },
  { name: 'Ciudad Autónoma de Buenos Aires', capital: 'Buenos Aires', cities: ['Palermo', 'Belgrano', 'Caballito', 'Flores', 'Villa Urquiza', 'Recoleta'] },
  { name: 'Catamarca', capital: 'San Fernando del Valle de Catamarca', cities: ['Belén', 'Andalgalá', 'Tinogasta', 'Recreo', 'Santa María', 'Valle Viejo'] },
  { name: 'Chaco', capital: 'Resistencia', cities: ['Sáenz Peña', 'Villa Ángela', 'Charata', 'Castelli', 'Las Breñas', 'Machagai'] },
  { name: 'Chubut', capital: 'Rawson', cities: ['Comodoro Rivadavia', 'Trelew', 'Puerto Madryn', 'Esquel', 'Sarmiento', 'Gaiman'] },
  { name: 'Córdoba', capital: 'Córdoba', cities: ['Río Cuarto', 'Villa María', 'Carlos Paz', 'San Francisco', 'Alta Gracia', 'Río Tercero'] },
  { name: 'Corrientes', capital: 'Corrientes', cities: ['Goya', 'Paso de los Libres', 'Curuzú Cuatiá', 'Mercedes', 'Bella Vista', 'Monte Caseros'] },
  { name: 'Entre Ríos', capital: 'Paraná', cities: ['Concordia', 'Gualeguaychú', 'Concepción del Uruguay', 'Villaguay', 'Chajarí', 'Victoria'] },
  { name: 'Formosa', capital: 'Formosa', cities: ['Clorinda', 'Pirané', 'El Colorado', 'Las Lomitas', 'Ibarreta', 'Laguna Blanca'] },
  { name: 'Jujuy', capital: 'San Salvador de Jujuy', cities: ['San Pedro', 'Libertador General San Martín', 'Perico', 'Palpalá', 'Humahuaca', 'La Quiaca'] },
  { name: 'La Pampa', capital: 'Santa Rosa', cities: ['General Pico', 'General Acha', 'Eduardo Castex', 'Realicó', '25 de Mayo', 'Intendente Alvear'] },
  { name: 'La Rioja', capital: 'La Rioja', cities: ['Chilecito', 'Chamical', 'Aimogasta', 'Chepes', 'Villa Unión', 'Famatina'] },
  { name: 'Mendoza', capital: 'Mendoza', cities: ['San Rafael', 'Godoy Cruz', 'Las Heras', 'Guaymallén', 'Luján de Cuyo', 'Maipú'] },
  { name: 'Misiones', capital: 'Posadas', cities: ['Oberá', 'Eldorado', 'Puerto Iguazú', 'Apóstoles', 'Leandro N. Alem', 'San Vicente'] },
  { name: 'Neuquén', capital: 'Neuquén', cities: ['Cutral Có', 'Plaza Huincul', 'Zapala', 'Centenario', 'Plottier', 'San Martín de los Andes'] },
  { name: 'Río Negro', capital: 'Viedma', cities: ['Bariloche', 'General Roca', 'Cipolletti', 'Villa Regina', 'Allen', 'Cinco Saltos'] },
  { name: 'Salta', capital: 'Salta', cities: ['Orán', 'Tartagal', 'Metán', 'Rosario de la Frontera', 'General Güemes', 'Cafayate'] },
  { name: 'San Juan', capital: 'San Juan', cities: ['Rawson', 'Chimbas', 'Rivadavia', 'Santa Lucía', 'Pocito', 'Caucete'] },
  { name: 'San Luis', capital: 'San Luis', cities: ['Villa Mercedes', 'Merlo', 'La Punta', 'Juana Koslay', 'Justo Daract', 'Quines'] },
  { name: 'Santa Cruz', capital: 'Río Gallegos', cities: ['Caleta Olivia', 'El Calafate', 'Puerto Deseado', 'Las Heras', 'Pico Truncado', '28 de Noviembre'] },
  { name: 'Santa Fe', capital: 'Santa Fe', cities: ['Rosario', 'Rafaela', 'Venado Tuerto', 'Reconquista', 'Santo Tomé', 'Villa Constitución'] },
  { name: 'Santiago del Estero', capital: 'Santiago del Estero', cities: ['La Banda', 'Termas de Río Hondo', 'Frías', 'Añatuya', 'Quimilí', 'Fernández'] },
  { name: 'Tierra del Fuego', capital: 'Ushuaia', cities: ['Río Grande', 'Tolhuin', 'Ushuaia (Base)', 'Puerto Almanza', 'Lago Escondido', 'San Sebastián'] },
  { name: 'Tucumán', capital: 'San Miguel de Tucumán', cities: ['Yerba Buena', 'Tafí Viejo', 'Concepción', 'Aguilares', 'Monteros', 'Lules'] },
];

export default function WeatherApp() {
  const [results, setResults] = useState<WeatherResult[]>([]);
  const [query, setQuery] = useState('Buenos Aires');
  const [locations, setLocations] = useState<Location[]>([]);
  const [selected, setSelected] = useState<Location | null>(null);
  const [current, setCurrent] = useState<CurrentWeather | null>(null);
  const [forecast, setForecast] = useState<DailyForecast[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // ÚNICAS declaraciones para provincia y ciudades
  const [province, setProvince] = useState<string>('');
  const [provinceCities, setProvinceCities] = useState<Location[]>([]);

  // Funcion para traer los datos
  async function fetchWeatherForLocation(loc: Location): Promise<WeatherResult> {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${loc.latitude}&longitude=${loc.longitude}&current_weather=true&daily=weathercode,temperature_2m_max,temperature_2m_min,precipitation_sum&timezone=auto&temperature_unit=celsius&windspeed_unit=kmh&precipitation_unit=mm`;

  const res = await fetch(url);
  if (!res.ok) throw new Error('Error al obtener el clima');

  const data = await res.json();

  const current: CurrentWeather = {
    temperature: data.current_weather.temperature,
    windspeed: data.current_weather.windspeed,
    weathercode: data.current_weather.weathercode,
  };

  const forecast: DailyForecast[] = data.daily.time
    .map((d: string, i: number) => ({
      date: d,
      tmax: data.daily.temperature_2m_max[i],
      tmin: data.daily.temperature_2m_min[i],
      precip: data.daily.precipitation_sum[i],
      weathercode: data.daily.weathercode[i],
    }))
    .slice(0, 7);

  return {
    location: loc,
    current,
    forecast,
  };
}


  useEffect(() => {
    // Load default city once
    handleSearch();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function handleSearch() {
    try {
      setError(null);
      setLoading(true);
      setProvince('');

      const normalizedQuery = query.toLowerCase().trim().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
      const foundProvince = PROVINCES.find(p => 
        p.name.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '') === normalizedQuery
      );

      if (foundProvince) {
        setProvince(foundProvince.name);
        await loadCitiesForProvince(foundProvince.name);
        return;
      }

      const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
        query
      )}&country=AR&count=10&language=es&format=json`;

      const res = await fetch(url);
      if (!res.ok) throw new Error('Error al buscar ubicaciones');

      const data = await res.json();

      const list: Location[] = (data?.results || [])
        .filter((r: any) => r.country_code === 'AR')
        .map((r: any) => ({
          name: r.name,
          admin1: r.admin1,
          latitude: r.latitude,
          longitude: r.longitude,
          country_code: r.country_code,
        }));

      setLocations(list);

      if (list.length > 0) {
        const citiesToFetch = list.slice(0, 5);

        const weatherResults = await Promise.all(
          citiesToFetch.map(fetchWeatherForLocation)
        );

        setResults(weatherResults);
      } else {
        setResults([]);
      }
    } catch (e: any) {
      setError(e?.message || 'Error inesperado');
    } finally {
      setLoading(false);
    }
  }


  async function selectLocation(loc: Location) {
    setSelected(loc);
    try {
      setError(null);
      setLoading(true);
      const url = `https://api.open-meteo.com/v1/forecast?latitude=${loc.latitude}&longitude=${loc.longitude}&current_weather=true&daily=weathercode,temperature_2m_max,temperature_2m_min,precipitation_sum&timezone=auto&temperature_unit=celsius&windspeed_unit=kmh&precipitation_unit=mm`;
      const res = await fetch(url);
      if (!res.ok) throw new Error('Error al obtener el clima');
      const data = await res.json();
      const cur: CurrentWeather = {
        temperature: data?.current_weather?.temperature,
        windspeed: data?.current_weather?.windspeed,
        weathercode: data?.current_weather?.weathercode,
      };
      setCurrent(cur);
      const days: DailyForecast[] = (data?.daily?.time || []).map((d: string, i: number) => ({
        date: d,
        tmax: data.daily.temperature_2m_max[i],
        tmin: data.daily.temperature_2m_min[i],
        precip: data.daily.precipitation_sum[i],
        weathercode: data.daily.weathercode[i],
      })).slice(0, 7);
      setForecast(days);
  
      // Solo actualizar provincia y ciudades cuando sea Argentina
      if (loc.admin1 && loc.country_code === 'AR') {
        setProvince(loc.admin1);
        await loadCitiesForProvince(loc.admin1);
      }
    } catch (e: any) {
      setError(e?.message || 'Error inesperado');
    } finally {
      setLoading(false);
    }
  }

  async function selectProvinceByName(name: string) {
    setProvince(name);
    // Limpiar ciudades anteriores para evitar resultados viejos
    setProvinceCities([]);
    const p = PROVINCES.find((pr) => pr.name === name);
    if (!p) {
      setProvinceCities([]);
      return;
    }
    try {
      setError(null);
      setLoading(true);
      const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(p.capital)}&country=AR&count=1&language=es&format=json`;
      const res = await fetch(url);
      if (!res.ok) throw new Error('Error al buscar provincia');
      const data = await res.json();
      const r = data?.results?.[0];
      if (r) {
        const loc = {
          name: p.capital,
          admin1: p.name,
          latitude: r.latitude,
          longitude: r.longitude,
          country_code: r.country_code,
        };
        await selectLocation(loc);
      } else {
        throw new Error('No se encontró la capital');
      }
    } catch (e: any) {
      setError(e?.message || 'Error inesperado');
    } finally {
      setLoading(false);
    }
  }

  async function loadCitiesForProvince(name: string) {
    if (!name) {
      setProvinceCities([]);
      return;
    }
    setProvinceCities([]);
    const provConfig = PROVINCES.find(p => p.name === name);
    
    try {
      const normalize = (s: string) =>
        (s || '')
          .toLowerCase()
          .normalize('NFD')
          .replace(/[\u0300-\u036f]/g, '')
          .replace(/^provincia de\s+/, '')
          .trim();
  
      const target = normalize(name);
      
      // 1. Obtener la capital
      const capitalUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(provConfig?.capital || name)}&country=AR&count=1&language=es&format=json`;
      const capRes = await fetch(capitalUrl);
      const capData = await capRes.json();
      const capLoc = capData?.results?.[0] ? {
        name: provConfig?.capital || capData.results[0].name,
        admin1: capData.results[0].admin1,
        latitude: capData.results[0].latitude,
        longitude: capData.results[0].longitude,
        country_code: capData.results[0].country_code,
      } : null;

      // 2. Obtener las ciudades configuradas
      const citiesToSearch = provConfig?.cities || [];
      
      const cityLocations: Location[] = [];
      await Promise.all(
        citiesToSearch.map(async (cityName) => {
          const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityName)}&country=AR&count=1&language=es&format=json`;
          const res = await fetch(url);
          if (!res.ok) return;
          const data = await res.json();
          const r = data?.results?.[0];
          if (r && (normalize(r.admin1 || '') === target || !provConfig)) {
            cityLocations.push({
              name: r.name,
              admin1: r.admin1,
              latitude: r.latitude,
              longitude: r.longitude,
              country_code: r.country_code,
            });
          }
        })
      );

      const allCities = capLoc ? [capLoc, ...cityLocations] : cityLocations;
      const dedup = allCities
        .filter((v, i, a) => a.findIndex((t) => t.name === v.name) === i)
        .slice(0, 7);
  
      setProvinceCities(dedup);

      // Obtener clima para todas
      const weatherResults = await Promise.all(
        dedup.map(fetchWeatherForLocation)
      );
      setResults(weatherResults);

    } catch {
      setProvinceCities([]);
      setResults([]);
    }
  }

  async function useMyLocation() {
    try {
      setError(null);
      setLoading(true);
      if (!('geolocation' in navigator)) {
        throw new Error('Tu navegador no soporta GPS');
      }
      const pos = await new Promise<GeolocationPosition>((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject, {
          enableHighAccuracy: true,
          timeout: 10000,
        });
      });
      const { latitude, longitude } = pos.coords;

      // Reverse geocoding para obtener nombre de ciudad/provincia
      const revRes = await fetch(
        `https://geocoding-api.open-meteo.com/v1/reverse?latitude=${latitude}&longitude=${longitude}&language=es`
      );
      const rev = await revRes.json();
      const place = rev?.results?.[0];
      const loc = {
        name: place?.name || 'Mi ubicación',
        admin1: place?.admin1 || place?.admin2 || undefined,
        latitude,
        longitude,
        country_code: place?.country_code || 'AR',
      };
      await selectLocation(loc);
    } catch (e: any) {
      setError(e?.message || 'No se pudo obtener tu ubicación');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-300 shadow-sm">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
          <h1 className="text-lg font-bold text-slate-900 tracking-tight">Clima<span className="text-slate-500 font-normal mx-2">·</span>Argentina</h1>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={useMyLocation}
              className="p-2 rounded-full hover:bg-slate-200 text-slate-600 transition-colors border border-transparent hover:border-slate-300"
              title="Mi ubicación"
              disabled={loading}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
            </button>
            <select
              value={province}
              onChange={(e) => selectProvinceByName(e.target.value)}
              className="px-3 py-1.5 border-2 rounded-lg border-slate-200 bg-white text-slate-800 font-medium focus:outline-none focus:border-slate-400 focus:ring-0 text-sm appearance-none cursor-pointer transition-colors"
            >
              <option value="">Provincia</option>
              {PROVINCES.map((p) => (
                <option key={p.name} value={p.name}>{p.name}</option>
              ))}
            </select>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSearch();
              }}
              className="hidden sm:flex items-center gap-1"
            >
              <div className="relative flex items-center">
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Buscar ciudad..."
                  className="w-40 focus:w-56 transition-all px-3 py-1.5 border-2 rounded-lg border-slate-200 bg-white text-slate-800 placeholder-slate-400 font-medium focus:outline-none focus:border-slate-400 focus:ring-0 text-sm pr-10"
                />
                <button
                  type="submit"
                  className="absolute right-1 p-1.5 text-slate-400 hover:text-slate-900 transition-colors"
                  disabled={loading}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="11" cy="11" r="8"></circle>
                    <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                  </svg>
                </button>
                {loading && (
                  <div className="absolute -left-5 top-1/2 -translate-y-1/2">
                    <div className="w-3 h-3 border-2 border-slate-300 border-t-slate-800 rounded-full animate-spin"></div>
                  </div>
                )}
              </div>
            </form>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-12">
        {error && (
          <div className="mb-8 p-4 bg-red-50 text-red-600 rounded-xl border border-red-100 text-sm">
            {error}
          </div>
        )}

      {results.length > 0 && (
  <section className="mb-16">
    <div className="flex items-baseline justify-between mb-8 border-b-2 border-slate-200 pb-2">
      <h3 className="text-sm font-bold text-slate-500 uppercase tracking-widest">
        Resultados para {province || query}
      </h3>
      <span className="text-xs font-bold text-slate-400 uppercase">{results.length} ciudades</span>
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
      {results.map((r) => (
        <div
          key={`${r.location.name}-${r.location.latitude}`}
          className="group relative bg-white rounded-2xl border-2 border-slate-200 p-6 shadow-sm transition-all duration-300 hover:border-slate-400 hover:shadow-md cursor-pointer"
          onClick={() => selectLocation(r.location)}
        >
          <div className="flex items-start justify-between mb-6">
            <div>
              <h2 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                {r.location.name}
              </h2>
              <p className="text-xs font-bold text-slate-500 mt-0.5 uppercase tracking-tighter">
                {r.location.admin1}
              </p>
            </div>

            <WeatherIcon
              code={r.current.weathercode}
              className="w-10 h-10 text-slate-900"
            />
          </div>

          <div className="flex items-end justify-between">
            <div className="flex items-baseline gap-1">
              <p className="text-4xl font-bold text-slate-900">
                {Math.round(r.current.temperature)}°
              </p>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Temp</p>
            </div>

            <div className="text-right">
              <p className="text-lg font-bold text-slate-700">
                {Math.round(r.current.windspeed)} <span className="text-xs font-bold text-slate-400">km/h</span>
              </p>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Viento</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  </section>
)}


        {selected && current && (
          <section className="mb-12 flex justify-center">
            <div className="w-full max-w-2xl bg-white rounded-2xl border-2 border-slate-300 p-6 sm:p-8 shadow-md transition-all">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <div className="space-y-2">
                  <div>
                    <h2 className="text-2xl font-bold text-slate-900 tracking-tight">{selected.name}</h2>
                    <p className="text-slate-600 mt-1 text-xs font-bold tracking-widest uppercase">{selected.admin1 || ''}</p>
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    {buildRecommendation(current, selected.name)}
                  </p>
                </div>
                <div className="flex items-center gap-6 bg-slate-50 p-4 rounded-xl border border-slate-200">
                  <WeatherIcon code={current.weathercode} className="w-16 h-16 text-slate-900 drop-shadow-sm" />
                  <div className="text-right">
                    <p className="text-5xl font-bold text-slate-900">
                      {Math.round(current.temperature)}°
                    </p>
                    <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest mt-0.5">Temperatura Actual</p>
                  </div>
                </div>
              </div>
              
              <div className="mt-8 pt-8 border-t-2 border-slate-100 grid grid-cols-2 sm:grid-cols-4 gap-6">
                <div className="bg-slate-50/50 p-3 rounded-lg border border-slate-100 text-center sm:text-left">
                  <p className="text-xl font-bold text-slate-900">
                    {Math.round(current.windspeed)} <span className="text-xs font-bold text-slate-400">km/h</span>
                  </p>
                  <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest mt-0.5">Viento</p>
                </div>
                <div className="bg-slate-50/50 p-3 rounded-lg border border-slate-100 text-center sm:text-left">
                  <p className="text-xl font-bold text-slate-900">
                    {Math.round(current.temperature + 2)}°
                  </p>
                  <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest mt-0.5">Sensación</p>
                </div>
              </div>
            </div>
          </section>
        )}

        {forecast.length > 0 && (
          <section>
            <div className="flex items-baseline justify-between mb-8 border-b-2 border-slate-200 pb-2">
              <h3 className="text-sm font-bold text-slate-500 uppercase tracking-widest">
                Pronóstico semanal
              </h3>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-4">
              {forecast.map((d) => (
                <div key={d.date} className="group bg-white rounded-2xl border-2 border-slate-100 p-5 flex flex-col items-center hover:border-slate-300 hover:shadow-sm transition-all duration-300">
                  <p className="mb-4 text-[10px] font-black text-slate-500 uppercase tracking-widest">
                    {new Date(d.date).toLocaleDateString('es-AR', { weekday: 'short' })}
                  </p>
                  <WeatherIcon code={d.weathercode} className="w-10 h-10 text-slate-900" />
                  <div className="mt-5 text-center">
                    <p className="text-2xl font-bold text-slate-900">
                      {Math.round(d.tmax)}°
                    </p>
                    <p className="text-sm font-bold text-slate-400">
                      {Math.round(d.tmin)}°
                    </p>
                  </div>
                  {d.precip > 0 && (
                    <div className="mt-4 text-[10px] font-black text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full border border-blue-100">
                      {Math.round(d.precip)} MM
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}
      </main>

      <footer className="mt-32 py-16 text-center border-t border-slate-100 bg-white">
        <div className="max-w-5xl mx-auto px-4 flex flex-col items-center gap-6">
          <div className="flex items-center gap-4">
            <span className="text-slate-400 text-sm">Germán Paladino</span>
            <a
              className="p-2 rounded-full hover:bg-slate-50 text-slate-400 hover:text-slate-600 transition-colors"
              href="https://www.linkedin.com/in/german-paladino-finck/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <LinkedInIcon className="w-5 h-5" />
            </a>
          </div>
          <p className="text-slate-300 text-[10px] uppercase tracking-widest">
            Datos proporcionados por <a className="hover:text-slate-500 transition-colors" href="https://open-meteo.com/" target="_blank" rel="noreferrer">Open‑Meteo</a>
          </p>
        </div>
      </footer>
    </div>
  );
}
