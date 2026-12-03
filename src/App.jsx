import React from 'react';
import { useEffect, useRef, useState } from 'react';
import { Subject, debounceTime, distinctUntilChanged, filter } from 'rxjs';
import { CloudSun, Search, MapPin, Github, AlertCircle, LoaderCircle } from 'lucide-react';
import WeatherCard from './components/WeatherCard.jsx';

const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;
const SAMPLE_TORONTO = {
  coord: { lon: -79.42, lat: 43.7 }, weather: [{ id: 800, main: 'Clear', description: 'clear sky', icon: '01d' }], base: 'stations',
  main: { temp: 6, feels_like: 2.5, temp_min: 5, temp_max: 7, pressure: 1021, humidity: 65, sea_level: 1021, grnd_level: 1001 },
  visibility: 10000, wind: { speed: 2.1, deg: 163 }, clouds: { all: 5 }, dt: 1605226867,
  sys: { type: 1, id: 718, country: 'CA', sunrise: 1605182924, sunset: 1605218115 }, timezone: -18000, id: 6167865, name: 'Toronto', cod: 200
};

export default function App() {
  const [query, setQuery] = useState('Toronto');
  const [weather, setWeather] = useState(SAMPLE_TORONTO);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const search$ = useRef(null);

  useEffect(() => {
    const subject = new Subject();
    search$.current = subject;
    const subscription = subject.pipe(debounceTime(450), distinctUntilChanged(), filter(value => value.trim().length > 1)).subscribe(city => fetchWeather(city));
    return () => { subscription.unsubscribe(); subject.complete(); };
  }, []);

  async function fetchWeather(city) {
    if (!API_KEY) {
      setError('Add your OpenWeatherMap API key to the .env file to search live cities. The supplied Toronto sample is shown for preview.');
      return;
    }
    setLoading(true); setError('');
    try {
      const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`);
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Could not find that city.');
      setWeather(data);
    } catch (err) { setError(err.message || 'Something went wrong. Please try again.'); }
    finally { setLoading(false); }
  }

  const submitSearch = (event) => { event.preventDefault(); if (query.trim()) fetchWeather(query.trim()); };
  const updateQuery = (value) => { setQuery(value); search$.current?.next(value); };
  return <main className="app-shell">
    <header className="topbar"><a className="brand" href="#top"><span className="brand-mark"><CloudSun size={22} /></span> atmos<span className="brand-dot">.</span></a><a className="github-link" href="https://github.com/" target="_blank" rel="noreferrer"><Github size={17} /> GitHub</a></header>
    <div className="content" id="top"><section className="intro"><div className="intro-icon"><CloudSun size={26} /></div><p className="eyebrow">YOUR WEATHER, AT A GLANCE</p><h1>Find your <em>forecast.</em></h1><p className="intro-copy">A little clarity for whatever the day brings.</p></section>
      <form className="search-form" onSubmit={submitSearch}><MapPin size={19} /><input aria-label="Search city" value={query} onChange={e => updateQuery(e.target.value)} placeholder="Search for a city..." /><button type="submit" disabled={loading}>{loading ? <LoaderCircle className="spin" size={18} /> : <Search size={18} />}<span>Search</span></button></form>
      {error && <div className="notice"><AlertCircle size={17} /><span>{error}</span></div>}
      {loading && <p className="loading-label">Updating weather…</p>}
      <WeatherCard weather={weather} />
      <footer><span>Made with React, RxJS & OpenWeatherMap</span><span>Stay curious. Stay prepared.</span></footer>
    </div>
  </main>;
}
