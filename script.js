async function getweather() {
    const city = document.getElementById("cityinput").value
    const apikey = "f6fbbf35ce367161e09725b58ae82524"
    const url = "https://api.openweathermap.org/data/2.5/weather?q=" + city + "&appid=" + apikey + "&units=metric";
     
    const response = await fetch(url)

    if(!response.ok){

        document.getElementById("weatherinfo").classList.add("hidden")
        document.getElementById("error").classList.remove("hidden")
        document.getElementById("error").textContent="city not found. Try again"
        return
    }

    const data = await response.json()

    document.getElementById("weatherinfo").classList.remove("hidden")
    document.getElementById("error").classList.add("hidden")

    document.getElementById("cityname").textContent = data.name + " , " +data.sys.country
    document.getElementById("localtime").textContent = new Date().toLocaleDateString()
    document.getElementById("weathericon").src ="https://openweathermap.org/img/wn/" + data.weather[0].icon + "@2x.png"
    document.getElementById("temperature").textContent = data.main.temp + "c"
    document.getElementById("description").textContent = data.weather[0].description
    document.getElementById("humidity").textContent = "Humidity: " + data.main.humidity + "%";
    document.getElementById("wind").textContent = "Wind: " + data.wind.speed + " km/h";

}