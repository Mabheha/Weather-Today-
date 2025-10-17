document.addEventListener('DOMContentLoaded', function() {
    var fetchButton = document.getElementById('fetch-button');
  
    fetchButton.addEventListener('click', function() {
      var cityInput = document.getElementById('city-input');
      var cityName = cityInput.value.trim();
  
      if (cityName !== '') {
        var url = 'https://api.openweathermap.org/data/2.5/weather?q=' + cityName + '&appid=_API_KEY';
  
        fetch(url)
          .then(function(response) {
            if (!response.ok) {
              throw new Error('Network response was not OK');
            }
            return response.json();
          })
          .then(function(data) {
            var weatherContainer = document.getElementById('weather-container');
            weatherContainer.innerHTML = '';
  
            var temperature = data.main.temp;
            var weatherDescription = data.weather[0].description;
            var humidity = data.main.humidity;
  
            var temperatureElement = document.createElement('p');
            temperatureElement.textContent = 'Temperature: ' + temperature + '°C';
  
            var weatherDescriptionElement = document.createElement('p');
            weatherDescriptionElement.textContent = 'Weather: ' + weatherDescription;
  
            var humidityElement = document.createElement('p');
            humidityElement.textContent = 'Humidity: ' + humidity + '%';
  
            weatherContainer.appendChild(temperatureElement);
            weatherContainer.appendChild(weatherDescriptionElement);
            weatherContainer.appendChild(humidityElement);
          })
          .catch(function(error) {
            console.log('Error:', error);
          });
      }
    });
  });