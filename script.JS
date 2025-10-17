document.getElementById("fetchButton").addEventListener("click", function() {
    var city = document.getElementById("cityInput").value;
    var apiKey = "_API_KEY"; // I have to replace my own "API key". this key is given by the ministry of weather of a perticular place
    
  
    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}`)
      .then(response => response.json())
      .then(data => {
        var weatherData = document.getElementById("weatherData");
        weatherData.innerHTML = `
          <div class="weather-info">
            <p class="label">City:</p>
            <p class="value">${data.name}</p>
          </div>
          <div class="weather-info">
            <p class="label">Temperature:</p>
            <p class="value">${data.main.temp} K</p>
          </div>
          <div class="weather-info">
            <p class="label">Weather:</p>
            <p class="value">${data.weather[0].description}</p>
          </div>
          <div class="weather-info">
            <p class="label">Humidity:</p>
            <p class="value">${data.main.humidity}%</p>
          </div>
        `;
      })
      .catch(error => console.log(error));
  });