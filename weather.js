let bar = document.querySelector(".search-bar");
let weather = document.querySelector(".weather-button");
let displayWeather = document.querySelector(".weather-info");


const apiKey = "4d8fb5b93d4af21d66a2948710284366";

const GetWeatherData = async (city) => {
    console.log("Fetching weather data for:", city);
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error("Failed to fetch weather data");
        }
        return await response.json(); // Return parsed JSON
    } catch (error) {
        console.error("Error fetching weather data:", error);
        throw error;
    }
};

weather.addEventListener("click", async (e) => {
    e.preventDefault();
    let city = bar.value.trim();
    if (city) {
        try {
            const data = await GetWeatherData(city);
            displayWeather.innerHTML = `
                <p class="weather-text">Weather information for ${city}:</p>
                <p class="weather-text">Temperature: ${data.main.temp} °C</p>
                <p class="weather-text">Humidity: ${data.main.humidity} %</p>
                <p class="weather-text">Wind Speed: ${data.wind.speed} m/s</p>
                <p class="weather-text">Description: ${data.weather[0].description}</p>
            `;
        } catch (error) {
            displayWeather.innerHTML = `<p class="weather-text">Error fetching weather data. Please try again.</p>`;
        }
    } else {
        displayWeather.innerHTML = `<p class="weather-text">Please enter a city name.</p>`;
    }
});``