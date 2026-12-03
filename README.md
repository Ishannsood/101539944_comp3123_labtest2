# Atmos — Weather Dashboard

A responsive weather dashboard built for **COMP3123 Lab Test 2** using React, Vite, the OpenWeatherMap Current Weather API, and RxJS.

## Features
- Search for current weather by city.
- Temperature in Celsius, condition description, weather icon, high/low temperature.
- Feels-like temperature, humidity, wind speed, pressure, visibility, cloudiness, sunrise and sunset.
- React function components, props, `useState`, and `useEffect`.
- RxJS `Subject`, `debounceTime`, and `distinctUntilChanged` for reactive city-search input.
- Responsive dark UI with weather-themed styling.
- Supplied Toronto JSON is used as a preview fallback until an API key is configured.

## API used
[OpenWeatherMap Current Weather API](https://openweathermap.org/current)

The app requests:

```text
https://api.openweathermap.org/data/2.5/weather?q={city}&appid={API_KEY}&units=metric
```

## Setup

1. Install Node.js (Node 20 or newer recommended).
2. Open this project folder in a terminal.
3. Install dependencies:

   ```bash
   npm install
   ```
4. Copy `.env.example` to `.env` and add your own API key:

   ```env
   VITE_OPENWEATHER_API_KEY=your_actual_key
   ```
5. Start the development server:

   ```bash
   npm run dev
   ```
6. Open the local URL printed by Vite.
7. Create a production build with `npm run build`.

**Important:** Never commit `.env` or expose a private API key in screenshots or public posts. Vite client-side environment variables are visible to users; for a production application, proxy API requests through a backend if the key must remain secret.

## Project structure

```text
101539944_comp3123_labtest2/
├── postman/
│   └── openweather-current-weather.postman_collection.json
├── screenshots/
│   └── README.md
├── src/
│   ├── components/WeatherCard.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── styles.css
├── .env.example
├── .gitignore
├── index.html
├── package.json
└── README.md
```

## Screenshots

Add your own screenshots after running the application. Save them in `screenshots/` and use relative Markdown image paths so GitHub renders the images from the repository:

```md
![Atmos weather dashboard](screenshots/weather-dashboard.png)
![City search result](screenshots/city-search.png)
```

This follows Cloudinary's relative-path method for adding README images. You can also drag and drop an image into GitHub's README editor, use a stable external image URL, or use an image-hosting service. Relative paths are recommended here because the screenshots stay version-controlled with the project. See [Cloudinary's guide to adding images to GitHub README files](https://cloudinary.com/guides/web-performance/4-ways-to-add-images-to-github-readme-1-bonus-method).

## Postman testing

Import `postman/openweather-current-weather.postman_collection.json` into Postman. Set the collection variable `apiKey` to your OpenWeatherMap API key, then send the `Toronto current weather` request. Capture a screenshot showing the request URL/parameters and a successful JSON response for the lab submission.

## GitHub and deployment

Create a GitHub repository named `101539944_comp3123_labtest2`, then from this folder run:

```bash
git init
git add .
git commit -m "Build Atmos weather dashboard for COMP3123 Lab Test 2"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/101539944_comp3123_labtest2.git
git push -u origin main
```

For Vercel: import the GitHub repository, set the framework preset to **Vite**, set the build command to `npm run build`, output directory to `dist`, and add `VITE_OPENWEATHER_API_KEY` under Project Settings → Environment Variables. Redeploy after adding the variable.

## Notes
- The supplied sample response is used only as the initial Toronto preview; it is historical sample data, not live weather.
- Live search requires a valid OpenWeatherMap API key.
- Add actual app screenshots and your deployed URL before final submission.
