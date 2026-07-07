
// WEATHER APP


const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");



const cityName = document.getElementById("cityName");
const temperature = document.getElementById("temperature");
const description = document.getElementById("weatherDescription");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const feelsLike = document.getElementById("feelsLike");
const visibility = document.getElementById("visibility");
const pressure = document.getElementById("pressure");
const sunrise = document.getElementById("sunrise");
const weatherIcon = document.getElementById("weatherIcon");
const dateTime = document.getElementById("dateTime");



const weatherDatabase = {

    kochi:{
        city:"Kochi",
        temp:30,
        desc:"Sunny",
        humidity:72,
        wind:13,
        feels:33,
        visibility:10,
        pressure:1012,
        sunrise:"05:58 AM",
        icon:"https://cdn-icons-png.flaticon.com/512/869/869869.png",
        theme:"sunny"
    },

    delhi:{
        city:"Delhi",
        temp:38,
        desc:"Clear Sky",
        humidity:38,
        wind:9,
        feels:42,
        visibility:8,
        pressure:1009,
        sunrise:"05:32 AM",
        icon:"https://cdn-icons-png.flaticon.com/512/869/869869.png",
        theme:"sunny"
    },

    mumbai:{
        city:"Mumbai",
        temp:28,
        desc:"Rain",
        humidity:90,
        wind:21,
        feels:30,
        visibility:5,
        pressure:1005,
        sunrise:"06:08 AM",
        icon:"https://cdn-icons-png.flaticon.com/512/1163/1163624.png",
        theme:"rain"
    },

    bangalore:{
        city:"Bangalore",
        temp:24,
        desc:"Cloudy",
        humidity:70,
        wind:15,
        feels:25,
        visibility:9,
        pressure:1010,
        sunrise:"06:01 AM",
        icon:"https://cdn-icons-png.flaticon.com/512/414/414825.png",
        theme:"cloudy"
    },

    shimla:{
        city:"Shimla",
        temp:12,
        desc:"Snow",
        humidity:88,
        wind:7,
        feels:8,
        visibility:6,
        pressure:1018,
        sunrise:"06:20 AM",
        icon:"https://cdn-icons-png.flaticon.com/512/642/642102.png",
        theme:"snow"
    }

};



function updateWeather(data){

    cityName.textContent = data.city;

    temperature.textContent = `${data.temp}°C`;

    description.textContent = data.desc;

    humidity.textContent = `${data.humidity}%`;

    wind.textContent = `${data.wind} km/h`;

    feelsLike.textContent = `${data.feels}°C`;

    visibility.textContent = `${data.visibility} km`;

    pressure.textContent = `${data.pressure} hPa`;

    sunrise.textContent = data.sunrise;

    weatherIcon.src = data.icon;

    updateBackground(data.theme);

}

function updateBackground(theme){

    document.body.classList.remove(
        "sunny",
        "cloudy",
        "rain",
        "snow",
        "night",
        "thunder"
    );

    document.body.classList.add(theme);

}



function searchWeather(){

    const city = cityInput.value.trim().toLowerCase();

    if(city===""){

        alert("Please enter a city");

        return;

    }

    if(weatherDatabase[city]){

        updateWeather(weatherDatabase[city]);

    }

    else{

        alert("City not found");

    }

}



searchBtn.addEventListener("click",searchWeather);



cityInput.addEventListener("keypress",function(e){

    if(e.key==="Enter"){

        searchWeather();

    }

});



function updateDateTime(){

    const now = new Date();

    const options={

        weekday:"long",

        day:"numeric",

        month:"long",

        year:"numeric"

    };

    const date=now.toLocaleDateString("en-IN",options);

    const time=now.toLocaleTimeString("en-IN",{

        hour:"2-digit",

        minute:"2-digit",

        second:"2-digit"

    });

    dateTime.textContent=`${date} | ${time}`;

}

setInterval(updateDateTime,1000);

updateDateTime();



updateWeather(weatherDatabase.mumbai);