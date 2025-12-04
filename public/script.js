const form = document.getElementById('searchForm');
const input = document.getElementById('cityInput');
const resultSection = document.getElementById('result');
const locationEl = document.getElementById('location');
const descEl = document.getElementById('desc');
const tempEl = document.getElementById('temp');
const feelsEl = document.getElementById('feels');
const humEl = document.getElementById('hum');
const windEl = document.getElementById('wind');
const iconEl = document.getElementById('icon');
const errorEl = document.getElementById('error');


form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const city = input.value.trim();
    if(!city) return;
    errorEl.textContent = '';
  resultSection.classList.add('hidden');

  try {
    const res = await fetch(`/weather?city=${encodeURIComponent(city)}`);
    if (!res.ok) {
      const err = await res.json().catch(()=>({ error: 'Unknown error' }));
      throw new Error(err.error || 'Failed to fetch weather');
    }
    const data = await res.json();
    locationEl.textContent = `${data.city}, ${data.country || ''}`;
    descEl.textContent = data.description || '';
    tempEl.textContent = data.temp != null ? Math.round(data.temp) : '—';
    feelsEl.textContent = data.feels_like != null ? Math.round(data.feels_like) : '—';
    humEl.textContent = data.humidity != null ? data.humidity : '—';
    windEl.textContent = data.wind_speed != null ? data.wind_speed : '—';

    if (data.icon) {
      iconEl.src = `https://openweathermap.org/img/wn/${data.icon}@2x.png`;
      iconEl.alt = data.description || 'weather icon';
    } else {
      iconEl.src = '';
      iconEl.alt = '';
    }

    resultSection.classList.remove('hidden');
  } catch (err) {
    errorEl.textContent = err.message;
    resultSection.classList.remove('hidden');
  }
});