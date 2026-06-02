const API_KEY = 'b1c9dabd20cdfec08895d28aa4c409bf';

document.getElementById('btn').onclick = getWeather;
document.getElementById('city').onkeypress = (e) => {
  if(e.key === 'Enter') getWeather();
}

function getWeather() {
  const city = document.getElementById('city').value.trim();
  if(!city) return alert('Please enter a city name');

  document.getElementById('loading').classList.remove('hidden');
  document.getElementById('weather').classList.add('hidden');
  document.getElementById('error').classList.add('hidden');

  fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`)
.then(res => res.json())
.then(data => {
    document.getElementById('loading').classList.add('hidden');

    if(data.cod == '404') {
      document.getElementById('error').textContent = 'City not found! Check spelling';
      document.getElementById('error').classList.remove('hidden');
      return;
    }
    if(data.cod == '401') {
      document.getElementById('error').textContent = 'Invalid API Key! Wait 30 mins after activation';
      document.getElementById('error').classList.remove('hidden');
      return;
    }

    document.getElementById('cityName').textContent = data.name + ', ' + data.sys.country;
    document.getElementById('temp').textContent = Math.round(data.main.temp) + '°C';
    document.getElementById('desc').textContent = data.weather[0].description;
    document.getElementById('humidity').textContent = 'Humidity: ' + data.main.humidity + '%';
    document.getElementById('wind').textContent = 'Wind: ' + data.wind.speed + ' m/s';

    const iconCode = data.weather[0].icon;
    document.getElementById('icon').src = `https://openweathermap.org/img/wn/${iconCode}@4x.png`;

    const temp = data.main.temp;
    if(temp > 30) {
      document.body.style.background = 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)';
    } else if(temp > 20) {
      document.body.style.background = 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)';
    } else if(temp > 10) {
      document.body.style.background = 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)';
    } else {
      document.body.style.background = 'linear-gradient(135deg, #30cfd0 0%, #330867 100%)';
    }

    document.getElementById('weather').classList.remove('hidden');
    localStorage.setItem('lastCity', city);
  })
.catch(() => {
    document.getElementById('loading').classList.add('hidden');
    document.getElementById('error').textContent = 'Network error! Check internet connection';
    document.getElementById('error').classList.remove('hidden');
  });
}

window.onload = () => {
  const lastCity = localStorage.getItem('lastCity');
  if(lastCity) {
    document.getElementById('city').value = lastCity;
    getWeather();
  }
}