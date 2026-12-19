const apiKey = API_KEY;
let weatherData;
let isImperial = false;

async function getWeather(city) {
    const url = `https://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${encodeURIComponent(city)}&days=7&aqi=no&alerts=yes`;

    const response = await fetch(url);
    const data = await response.json();

    if (data.error) {
        alert(data.error.message);
        return;
    }

    console.log(data);

    weatherData = data;
    showToday(data);
    showHours();
}
function showToday(data) {

    const date = new Date(data.forecast.forecastday[0].date + "T00:00");

    document.querySelector(".place").textContent = data.location.name + ', ' + data.location.country;
    document.querySelector(".date").textContent = date.toDateString();
    document.querySelector(".temperature").textContent = Math.round(isImperial ? data.current.temp_f : data.current.temp_c) + "°";
    document.querySelector(".sun").src = data.current.condition.icon;

    const boxes = document.querySelectorAll(".para_data");
    boxes[0].textContent = Math.round(isImperial ? data.current.feelslike_f : data.current.feelslike_c) + "°";
    boxes[1].textContent = Math.round(data.current.humidity) + "%";
    boxes[2].textContent = isImperial ? Math.round(data.current.wind_mph) + " mph" : Math.round(data.current.wind_kph) + " kmph";
    boxes[3].textContent = isImperial ? data.current.precip_in + " in" : data.current.precip_mm + " mm";

    const days = document.querySelectorAll(".day");
    const options = document.querySelectorAll("#day option");
    const dailyIcon = document.querySelectorAll(".day_icon");
    const dailyTempMax = document.querySelectorAll(".max_temp");
    const dailyTempMin = document.querySelectorAll(".min_temp");

    for (let i = 0; i < data.forecast.forecastday.length; i++) {
        days[i].textContent = new Date(data.forecast.forecastday[i].date + "T00:00").toLocaleDateString('en-US', { weekday: 'short' });
        options[i].textContent = new Date(data.forecast.forecastday[i].date + "T00:00").toLocaleDateString('en-US', { weekday: "long" });
        options[i].value = i;
        dailyIcon[i].src = data.forecast.forecastday[i].day.condition.icon;
        dailyTempMax[i].textContent = Math.round(isImperial ? data.forecast.forecastday[i].day.maxtemp_f : data.forecast.forecastday[i].day.maxtemp_c) + "°";
        dailyTempMin[i].textContent = Math.round(isImperial ? data.forecast.forecastday[i].day.mintemp_f : data.forecast.forecastday[i].day.mintemp_c) + "°";
    }
}

function showHours() {
    const dayNumber = document.querySelector("#day").selectedIndex;
    const hourly = document.querySelectorAll(".hour");

    for (let i = 0; i < weatherData.forecast.forecastday[dayNumber].hour.length; i++) {
        const h = Number(weatherData.forecast.forecastday[dayNumber].hour[i].time.slice(11, 13));
        const time = (h % 12 || 12) + (h < 12 ? " AM" : " PM");

        hourly[i].querySelector(".hourly_icon").src = weatherData.forecast.forecastday[dayNumber].hour[i].condition.icon;
        hourly[i].querySelector(".time").textContent = time;
        hourly[i].querySelector(".hourly_temp").textContent = Math.round(isImperial ? weatherData.forecast.forecastday[dayNumber].hour[i].temp_f : weatherData.forecast.forecastday[dayNumber].hour[i].temp_c) + "°";
    }
}

const searchInput = document.getElementById("search_bar");
const searchButton = document.getElementById("search");

function searchCity() {
    const city = searchInput.value.trim();

    if (city !== "") {
        getWeather(city);
    }
}
searchButton.addEventListener("click", searchCity);

searchInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        searchCity();
    }
});

document.querySelector("#day").addEventListener("change", showHours);

const unitsButton = document.querySelector(".units_button");
const unitsMenu = document.querySelector(".units_menu");
const imperialButton = document.querySelector("#imperial");
const metricButton = document.querySelector("#metric");

unitsButton.addEventListener("click", function () {
    unitsMenu.hidden = !unitsMenu.hidden;
});

function setUnits(imperial) {
    isImperial = imperial;
    imperialButton.classList.toggle("selected", imperial);
    metricButton.classList.toggle("selected", !imperial);
    unitsMenu.hidden = true;
    showToday(weatherData);
    showHours();
}

imperialButton.addEventListener("click", function () {
    setUnits(true);
});
metricButton.addEventListener("click", function () {
    setUnits(false);
});
getWeather("Rajkot")