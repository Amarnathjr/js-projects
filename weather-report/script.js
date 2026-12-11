
const weatherForm=document.getElementById("weatherForm");
const result=document.getElementById("result");

weatherForm.addEventListener("submit",async(event)=>{
    event.preventDefault();
    const country=document.getElementById("country").value.trim();

    try{
        result.textContent="loading weather...";
        const geoResponse=await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(country)}&count=1&language=en&format=json`);
        if(!geoResponse.ok){
            throw new Error("api request failed");
        }
        const geoData = await geoResponse.json();
        console.log(geoData);
        if(!geoData.results  || geoData.results.length===0){
            throw new Error("location is empty");
            
        }
        const location=geoData.results[0];
        const latitude=location.latitude;
        const longitude=location.longitude;
        console.log(latitude);
        console.log(longitude);
        const weatherResponse = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m`
        );
        const weatherData = await weatherResponse.json();
        console.log(weatherData);
        result.innerHTML=`
                   <p>Temperature: ${weatherData.current.temperature_2m} °C</p>
            <p>Humidity: ${weatherData.current.relative_humidity_2m}%</p>
            <p>Wind Speed: ${weatherData.current.wind_speed_10m} km/h</p>
        `



    }
    catch(error){
        result.textContent=error.message;
        console.log(error);
    }
})


async function getUser(){

    try{
        const response=await fetch("https://api.open-meteo.com/v1/forecast?latitude=52.52&longitude=13.41&hourly=temperature_2m");
        if(!response.ok){
            throw new Error("api request failed");
        }
        const data=await response.json();
        console.log(data);
    }
    catch (error) {
        console.log(error);
    }
}

getUser();




