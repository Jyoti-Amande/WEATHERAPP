async function getWeather() {
        const location = document.getElementById("locationInput").value;
        const resultDiv = document.getElementById("weatherResult");
        const errorDiv = document.getElementById("errorMsg");

        resultDiv.innerHTML = "";
        errorDiv.innerHTML = "";

        if (!location) {
            errorDiv.innerHTML = "Please enter a location.";
            return;
        }

        const apiKey = "c2adc23a2c00431ab35105828262002";
        const url = `http://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${location}&aqi=yes`;

        try {
            const response = await fetch(url);
            const data = await response.json();

            if (data.error) {
                errorDiv.innerHTML = data.error.message;
                return;
            }

            const tempC = data.current.temp_c;
            const condition = data.current.condition.text;
            const cityName = data.location.name;
            const country = data.location.country;

            resultDiv.innerHTML = `
                <strong>${cityName}, ${country}</strong><br>
                🌡 Temperature: ${tempC}°C<br>
                ☁ Condition: ${condition}
            `;
        } catch (error) {
            errorDiv.innerHTML = "Something went wrong. Try again.";
        }
    }