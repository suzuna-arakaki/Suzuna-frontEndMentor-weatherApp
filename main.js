const searchInput = document.querySelector('.search-input')
const searchBtn = document.querySelector('#searchBtn')

const locationName = document.querySelector('.location-name')
const date = document.querySelector('.date')
const getCurrentWeather = document.querySelector('#get-current-weather')
const feelsLike = document.querySelector('#feels-like')
const humidity = document.querySelector('#humidity')
const wind = document.querySelector('#wind')
const precipitation = document.querySelector('#precipitation')
const getHourlyForecast = document.querySelector('.get-hourly-forecast')
const getDailyForecast = document.querySelector('#get-daily-forecast')

// getTodaysDate
const today = new Date();
const todaysMonth = new Date().toLocaleDateString('en-US', { month: 'long' });
const weekday = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thuresday", "Friday", "Saturday"]
const dayOfTheWeek = today.getDay();
const todaysDay = weekday[dayOfTheWeek];
date.textContent = `${todaysDay}, ${todaysMonth} ${today.getDate()}, ${today.getFullYear()}`




// async function fetchLocationData() {
//   // const toLowerCaseInputName = inputName.toLowerCase()
//   try {
//     const resGeocodingAPIData = await fetch("https://geocoding-api.open-meteo.com/v1/search?name=vancouver&count=1&language=en&format=json");
//     const geocodingAPIData = await resGeocodingAPIData.json();
//     const lat = geocodingAPIData.results[0].latitude;
//     const long = geocodingAPIData.results[0].longitude;
//     const locationName = geocodingAPIData.results[0].name;

//     // console.log(lat, long, locationName)
//     return lat, long, locationName
//   } catch (err) {
//     console.error(err)
//   }
// }
// fetchLocationData()

// getLocationData()

async function fetchCurrentData() {
  const resCurrentData = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=49.24966&longitude=-123.11934&current=apparent_temperature,relative_humidity_2m,precipitation,temperature_2m,is_day,rain,showers,wind_speed_10m&timezone=auto`);
  const currentData = await resCurrentData.json();
  return currentData
}

async function fetchHourlyAndDailyData() {
  try {
    const resHourlyAndDailyData = await fetch("https://api.open-meteo.com/v1/forecast?latitude=49.24966&longitude=-123.11934&hourly=temperature_2m,precipitation&daily=temperature_2m_max,temperature_2m_min");
    // const resHourly = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${long}&hourly=temperature_2m`);
    const hourlyAndDailyData = await resHourlyAndDailyData.json();
    return hourlyAndDailyData
  } catch (err) {
    console.error(err);
  }
}
// fetchHourlyAndDailyData()

async function buildCurrentData() {
  try {
    const currentWeatherData = await fetchCurrentData()
    feelsLike.textContent = `
    ${currentWeatherData.current.apparent_temperature}
    ${currentWeatherData.current_units.apparent_temperature}
    `
    humidity.textContent = `
    ${currentWeatherData.current.relative_humidity_2m}
    ${currentWeatherData.current_units.relative_humidity_2m}
    `
    wind.textContent = `
    ${currentWeatherData.current.wind_speed_10m}
    ${currentWeatherData.current_units.wind_speed_10m}
    `
    precipitation.textContent = `
    ${currentWeatherData.current.precipitation}
    ${currentWeatherData.current_units.precipitation}
    `
  } catch (err) {
    console.error(err)
  }
}

buildCurrentData()

async function buildHourlyDailyData() {
  try {
    const data = await fetchHourlyAndDailyData();
    const dayHours = data.daily.time;
    const hours = data.hourly.time;

    const temperatureMax = data.daily.temperature_2m_max;
    const temperatureMin = data.daily.temperature_2m_min;
    const tempMaxUnit = data.daily_units.temperature_2m_max;
    const tempMinUnit = data.daily_units.temperature_2m_min;

    const temperatures = data.hourly.temperature_2m;
    const tempUnit = data.hourly_units.temperature_2m;
    const precipitations = data.hourly.precipitation;

    getDailyForecast.innerHTML = "";
    getHourlyForecast.innerHTML = "";


    dayHours.forEach((dayhour, i) => {
      const dayTempMax = temperatureMax[i];
      const dayTempMin = temperatureMin[i];
      const dailyForecast = document.createElement('div')
      dailyForecast.classList.add('get-daily-forecast')

      dailyForecast.innerHTML = `
      <p class="day">${dayhour}</p>
      <img src="./assets/images/icon-sunny.webp" alt="" style="width: 50px; height: 50px;">
      <div class="tempreture">
        <p class="hight-temp">${dayTempMax}${tempMaxUnit}</p>
        <p class="low-temp">${dayTempMin}${tempMinUnit}</p>
      </div>
      `
      getDailyForecast.appendChild(dailyForecast)
    })

    hours.forEach((hour, i) => {
      const temp = temperatures[i];
      const precipitation = precipitations[i];
      const hourlyForecast = document.createElement('div')
      hourlyForecast.classList.add('hourly-forecast')
      const hourlyImage = document.querySelector('#hourly-image');

      // if (precipitation === 0){
      //   hourlyImage.src = "./assets/images/icon-sunny.webp"
      // } 
      // else if (precipitation > 0 || precipitation < 0.5) {
      //   hourlyImage.src = "./assets/images/icon-partly-cloudy.webp"
      // } 

      hourlyForecast.innerHTML = `
      <img src="./assets/images/icon-partly-cloudy.webp" id="hourly-image" alt="" style="width: 50px; height: 50px;">
      <p class="hour">${hour.slice(11, 16)}</p>
      <p class="hour-degree">${temp}${tempUnit}</p>
      `
      getHourlyForecast.appendChild(hourlyForecast)
    })
  } catch (err) {
    console.error(err);
  }
}

buildHourlyDailyData()

// 1.searchInputから.valueでインプット内の値を取る
// 2.1の値をname変数に入れて他の関数でも呼び出せるようにする
// 3.
searchBtn.addEventListener("click", function () {
  // e.preventDefault();
  const inputValue = searchInput.value;
  console.log(inputValue)

  async function getLocationData() {
    // const toLowerCaseInputName = inputName.toLowerCase()
    try {
      const resGeocodingAPIData = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${inputValue}&count=1&language=en&format=json`);
      const geocodingAPIData = await resGeocodingAPIData.json();
      const lat = geocodingAPIData.results[0].latitude;
      const long = geocodingAPIData.results[0].longitude;
      const locationName = geocodingAPIData.results[0].name;

      console.log(lat, long, locationName)
      return lat, long, locationName
    } catch (err) {
      console.error(err)
    }
  }
  getLocationData()

  async function getCurrentData() {
    const resCurrentData = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${long}&current=apparent_temperature,relative_humidity_2m,precipitation,temperature_2m,is_day,rain,showers,wind_speed_10m&timezone=auto&hourly=temperature_2m,precipitation&daily=temperature_2m_max,temperature_2m_min`);
    const currentData = await resCurrentData.json();
    return currentData
  }
  getCurrentData()

  // async function getHourlyAndDailyData() {
  //   try {
  //     const resHourlyAndDailyData = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${long}&hourly=temperature_2m,precipitation&daily=temperature_2m_max,temperature_2m_min`);
  //     const hourlyAndDailyData = await resHourlyAndDailyData.json();
  //     return hourlyAndDailyData
  //   } catch (err) {
  //     console.error(err);
  //   }
  // }
  // getHourlyAndDailyData()

  async function buildInputValueData() {
    try {
      const data = await getCurrentData();
      const dayHours = data.daily.time;
      const hours = data.hourly.time;

      const temperatureMax = data.daily.temperature_2m_max;
      const temperatureMin = data.daily.temperature_2m_min;
      const tempMaxUnit = data.daily_units.temperature_2m_max;
      const tempMinUnit = data.daily_units.temperature_2m_min;

      const temperatures = data.hourly.temperature_2m;
      const tempUnit = data.hourly_units.temperature_2m;
      const precipitations = data.hourly.precipitation;

      getDailyForecast.innerHTML = "";
      getHourlyForecast.innerHTML = "";


      dayHours.forEach((dayhour, i) => {
        const dayTempMax = temperatureMax[i];
        const dayTempMin = temperatureMin[i];
        const dailyForecast = document.createElement('div')
        dailyForecast.classList.add('get-daily-forecast')

        dailyForecast.innerHTML = `
        <p class="day">${dayhour}</p>
        <img src="./assets/images/icon-sunny.webp" alt="" style="width: 50px; height: 50px;">
        <div class="tempreture">
          <p class="hight-temp">${dayTempMax}${tempMaxUnit}</p>
          <p class="low-temp">${dayTempMin}${tempMinUnit}</p>
        </div>
        `
        getDailyForecast.appendChild(dailyForecast)
      })

      hours.forEach((hour, i) => {
        const temp = temperatures[i];
        const precipitation = precipitations[i];
        const hourlyForecast = document.createElement('div')
        hourlyForecast.classList.add('hourly-forecast')
        const hourlyImage = document.querySelector('#hourly-image');

        // if (precipitation === 0){
        //   hourlyImage.src = "./assets/images/icon-sunny.webp"
        // } 
        // else if (precipitation > 0 || precipitation < 0.5) {
        //   hourlyImage.src = "./assets/images/icon-partly-cloudy.webp"
        // } 

        hourlyForecast.innerHTML = `
        <img src="./assets/images/icon-partly-cloudy.webp" id="hourly-image" alt="" style="width: 50px; height: 50px;">
        <p class="hour">${hour.slice(11, 16)}</p>
        <p class="hour-degree">${temp}${tempUnit}</p>
        `
        getHourlyForecast.appendChild(hourlyForecast)
      })
    } catch (err) {
      console.error(err);
    }
  }
  buildInputValueData()
})




// This getTodaysDay function is not the best solution for getting day of the week but 
// function getTodaysDay() {
//   const dayNum = today.getDay();
//   console.log(dayNum)
//   const todaysDay = 
//   (dayNum == 0) ? "Sun" : (dayNum == 1) ? "Mon" : (dayNum == 2) ? "Tue" : (dayNum == 3) ? "Wed" :(dayNum == 4) ? "Thu" : (dayNum == 5) ? "Fri" : "Sat";
//   return todaysDay
// }
