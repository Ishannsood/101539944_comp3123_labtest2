import React from 'react';
import { MapPin, Wind, Droplets, Gauge, Eye, Sunrise, Sunset, Thermometer } from 'lucide-react';

const iconUrl = (code) => `https://openweathermap.org/img/wn/${code || '01d'}@4x.png`;
const toTime = (unix, timezone = 0) => new Intl.DateTimeFormat('en', { hour: 'numeric', minute: '2-digit', timeZone: 'UTC' }).format(new Date((unix + timezone) * 1000));

export default function WeatherCard({ weather }) {
  const { name, sys, main, weather: conditions, wind, visibility, clouds, timezone = 0 } = weather;
  const condition = conditions?.[0] || {};
  const stats = [
    { label: 'Feels like', value: `${Math.round(main.feels_like)}°`, icon: Thermometer },
    { label: 'Humidity', value: `${main.humidity}%`, icon: Droplets },
    { label: 'Wind speed', value: `${wind.speed} m/s`, icon: Wind },
    { label: 'Pressure', value: `${main.pressure} hPa`, icon: Gauge },
    { label: 'Visibility', value: `${(visibility / 1000).toFixed(1)} km`, icon: Eye },
    { label: 'Cloudiness', value: `${clouds.all}%`, icon: Droplets },
  ];
  return <>
    <section className="hero-card">
      <div className="hero-top"><div><p className="eyebrow">CURRENT WEATHER</p><h2><MapPin size={17} /> {name}, {sys.country}</h2></div><span className="live-pill"><i /> Live conditions</span></div>
      <div className="hero-main"><div><div className="temperature">{Math.round(main.temp)}<span>°C</span></div><p className="condition">{condition.description}</p><p className="range">H: {Math.round(main.temp_max)}° <span>·</span> L: {Math.round(main.temp_min)}°</p></div><div className="weather-art"><img src={iconUrl(condition.icon)} alt={condition.description || 'Weather icon'} /><span>{condition.main}</span></div></div>
      <div className="sun-row"><div><Sunrise size={18} /><span>Sunrise</span><strong>{toTime(sys.sunrise, timezone)}</strong></div><div><Sunset size={18} /><span>Sunset</span><strong>{toTime(sys.sunset, timezone)}</strong></div></div>
    </section>
    <section className="details-section"><div className="section-heading"><div><p className="eyebrow">AT A GLANCE</p><h3>Weather details</h3></div><span className="muted">Today's conditions</span></div><div className="stats-grid">{stats.map(({ label, value, icon: Icon }) => <article className="stat-card" key={label}><div className="stat-icon"><Icon size={19} /></div><p>{label}</p><strong>{value}</strong></article>)}</div></section>
  </>;
}
