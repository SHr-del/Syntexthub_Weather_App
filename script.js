const searchButton = document.getElementById("search-btn");
const cityInput = document.getElementById("city-input");
const errorMessage = document.getElementById("error-message");
const tempElement = document.getElementById("temp");
const cityNameElement = document.getElementById("city-name");
const weatherConditionElement = document.getElementById("weather-condition");
const humidityElement = document.getElementById("humidity");
const windSpeedElement = document.getElementById("wind-speed");
const unitButton = document.getElementById("unit-btn");
const feelsLikeElement = document.getElementById("feels-like");
const pressureElement = document.getElementById("pressure");
const minMaxElement = document.getElementById("min-max");
const localTimeElement = document.getElementById("local-time");
const localDateElement = document.getElementById("local-date");
const weatherIconElement = document.getElementById("weather-icon");
let currentUnit = "C";
let currentTemp = null;
let dataFeelsLike = null;
let minTemp = null;
let maxTemp = null;
let cityTimezone = 0;

const apiKey ="53755502c028aafeef11703fb07344bd"



function searchCity(){
    const city = cityInput.value.trim();
    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
    fetch(apiUrl).then(response  => {
        if (!response.ok){
            throw new Error("City not found!");
        }
        return response.json();
    }).then(data => {
        currentTemp = data.main.temp;
        tempElement.textContent = `${data.main.temp}\u00B0C`;
        cityNameElement.textContent = data.name;
        weatherConditionElement.textContent = data.weather[0].description;
        const weatherCode = data.weather[0].main;
        if (weatherCode === "Clear"){
            weatherIconElement.src = "icons/sunny.png";
        }else if(weatherCode === "Clouds"){
            const iconCode = data.weather[0].icon;
            console.log("weather icon:", iconCode);
            if (iconCode === "02d" || 
                iconCode === "02n" || 
                iconCode === "03d" ||
                 iconCode === "03n" ||
                iconCode === "04d" || 
            iconCode === "04n"){
                weatherIconElement.src = "icons/partly_cloudy.png";
            }else{
                weatherIconElement.src = "icons/cloudy.png";
            }
        }else if (weatherCode === "Rain" || weatherCode === "Drizzle"){
            weatherIconElement.src = "icons/rainy.png";
        }else if(weatherCode === "Thunderstorm"){
            weatherIconElement.src = "icons/thunderstorm.png";
        }else if (weatherCode === "Snow"){
            weatherIconElement.src = "icons/snowy.png";
        }else if(weatherCode === "Mist" ||
            weatherCode === "Fog" || 
            weatherCode === "Haze" ||
            weatherCode === "Smoke"){
                weatherIconElement.src = "icons/cloudy.png";

        }else{
            weatherIconElement.src = "icons/cloudy.png";
        }
    
        humidityElement.textContent = `${data.main.humidity}%`;
        windSpeedElement.textContent = `${(data.wind.speed * 3.6).toFixed(1)} km/h`;
        pressureElement.textContent = `${data.main.pressure}hpa`;
        minTemp = data.main.temp_min;
        maxTemp = data.main.temp_max;
        minMaxElement.textContent = `${data.main.temp_min.toFixed(1)}\u00B0C / ${data.main.temp_max.toFixed(1)}\u00B0C`;
        dataFeelsLike = data.main.feels_like;
        cityTimezone = data.timezone;
        console.log("City timezone", cityTimezone);
        feelsLikeElement.textContent = `${data.main.feels_like.toFixed(1)}\u00B0C`;
    }).catch(error => {
        errorMessage.textContent = error.message;
        tempElement.textContent = "--C";
        cityNameElement.textContent = "";
        weatherConditionElement.textContent = "";
        humidityElement.textContent = "--%";
        windSpeedElement.textContent = "--km/h";
    });
    
    if (city === ""){
        errorMessage.textContent = "Please enter a city name!";
    }else{
     errorMessage.textContent = "";
     console.log(city);
    }

};

function convertTemperature(){
    if (currentTemp === null){
        return;
    }

    if (currentUnit === "C"){
        const farenheit = (currentTemp * 9/5) + 32;
        tempElement.textContent = `${farenheit.toFixed(1)}\u00B0F`;
        feelsLikeElement.textContent = `${(dataFeelsLike * 9/5 + 32).toFixed(1)}\u00B0F`;
        minMaxElement.textContent = `${(minTemp * 9/5 + 32).toFixed(1)}\u00B0F / ${(maxTemp * 9/5 + 32).toFixed(1)}\u00B0F`;
        currentUnit = "F";
        unitButton.textContent = "Switch to C";
    
}else{
    tempElement.textContent = `${currentTemp.toFixed(1)}\u00B0C`;
    feelsLikeElement.textContent = `${dataFeelsLike.toFixed(1)}\u00B0C`;
    minMaxElement.textContent = `${minTemp.toFixed(1)}\u00B0C / ${maxTemp.toFixed(1)}\u00B0C`;
    currentUnit = "C";
    unitButton.textContent = "Switch to F";

}
};

unitButton.addEventListener("click", convertTemperature);

searchButton.addEventListener("click", searchCity);

cityInput.addEventListener("input", function(){
    errorMessage.textContent = "";
});

searchButton.addEventListener("click", searchCity);
cityInput.addEventListener("keydown", function(event){
    if(event.key === "Enter"){
        searchCity();
    }
});

function updateClock(){
    const cityDate = new Date(Date.now() + cityTimezone * 1000);
    localTimeElement.textContent = cityDate.toLocaleTimeString("en-GB", {
        timeZone: "UTC",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
    });

    localDateElement.textContent = cityDate.toLocaleDateString("en-GB", {
        timeZone: "UTC",
        day: "2-digit",
        month: "long",
        year: "numeric"
    });
    
}
setInterval(updateClock, 1000);

