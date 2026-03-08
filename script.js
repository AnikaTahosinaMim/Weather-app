const loadWeather = async () => {
  const city = document.getElementById("cityInput").value.trim();
  const res = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${city},BD&appid=788f9ae7a9c2654fe35a61040e441737&units=metric`,
  );

  const data = await res.json();
  display(data);
};
const display = (word) => {
  const conatiner = document.getElementById("container");
  conatiner.innerHTML = `
  <div class="text-center text-white text-3xl font-bold py-8">
                <p class="" id="temp"> ${word.main.temp} °C
                </p>
                <h1 id="cityName">${word.name}</h1>
            </div>
            <div class="flex text-white justify-between gap-2 items-center">
                <div class=" flex gap-2 items-center ">
                    <img class="h-14 w-14" src="./images/humidity.png" alt="">
                    <div>
                        <h1 class="font-bold text-2xl" id="condition">${word.main.humidity}%</h1>
                        <p class="font-bold">humidity</p>
                    </div>

                </div>
                <div class=" flex gap-2  items-center ">
                    <img class="h-14 w-14" src="./images/wind.png" alt="">
                    <div>
                        <h1 class="font-bold text-2xl" id="condition">${word.wind.speed}Km/h</h1>
                        <p class="font-bold">wind</p>
                    </div>
                </div>
            </div>
  `;
};

// btn ar sekono jaigai click krle hbe
const searchWrapper = document.getElementById("searchWrapper");

searchWrapper.addEventListener("click", loadWeather);
