/*const inputBox=document.querySelector('.input-box');
const searchBtn=document.getElementById('searchBtn');
const weather_img=document.querySelector('.weather-img');
const temperature=document.querySelector('.temperature');
const description=document.querySelector('.description');
const humidity=document.getElementById('humidity');
const wind_speed=document.getElementById('wind-speed');


async function checkWeather(city){
const api_key="aaa0a70238edd0db513f1a5f6b84f2c1";
const url= `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${api_key}&units=metric`;

const weather_data=await fetch(`${url}`).then(response=>response.json());
temperature.innerHTML=`${Math.round(weather_data.main.temp)}°C`;
description.innerHTML=`${weather_data.weather[0].description}`;
humidity.innerHTML=`${weather_data.main.humidity}%`;
wind_speed.innerHTML=`${weather_data.wind.speed}km/H`;


switch(weather_data.weather[0].main){
    case 'Clouds':
        weather_img.src= "images/cloud.png";
        break;
    case 'Clear':
        weather_img.src= "images/clear.png";
        break;
    case 'Rain':
        weather_img.src= "images/rain.png";
        break;
    case 'Snow':
        weather_img.src= "images/snow.png";
        break;
        default:
        weather_img.src= "images/mist.png";
        break;
}
console.log(weather_data);
}
searchBtn.addEventListener('click',()=>{
    checkWeather(inputBox.value);
});*/
        
const inputBox = document.querySelector('.input-box');
const searchBtn = document.getElementById('searchBtn');
const weather_img = document.querySelector('.Weather-img');
const temperature = document.querySelector('.temperature');
const description = document.querySelector('.description');
const humidity = document.getElementById('humidity');
const wind_speed = document.getElementById('wind-speed');
const location_not_found=document.querySelector('location-not-found');
const weather_body=document.querySelector('.weather-body');
async function checkWeather(city) {
    if (!city) return; // do nothing if input is empty
    const api_key = "aaa0a70238edd0db513f1a5f6b84f2c1";
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${api_key}&units=metric`;
    try {
        const response = await fetch(url);
        if (!response.ok) {
            alert("City not found");
            return;
     }
        const weather_data = await response.json();
        temperature.innerHTML = `${Math.round(weather_data.main.temp)}<sup>°C</sup>`;
        description.innerHTML = `${weather_data.weather[0].description}`;
        humidity.innerHTML = `${weather_data.main.humidity}%`;
        wind_speed.innerHTML = `${weather_data.wind.speed} km/h`;
        switch (weather_data.weather[0].main) {
            case 'Clouds':
                weather_img.src = "images/clouds.png";
                break;
            case 'Clear':
                weather_img.src = "images/clear.png";
                break;
             case 'Rain':
                weather_img.src = "images/rain.png";
                break;
            case 'Snow':
                weather_img.src = "images/snow.png";
                break;
            default:
                weather_img.src = "images/mist.png";
                break;
        }
        console.log(weather_data);
    } catch (error) {
        alert("Error fetching weather data");
        console.error(error);
    }
}
searchBtn.addEventListener('click', () => {
    checkWeather(inputBox.value.trim());
});