

let cities = [
  "المنوفية",
  "القاهرة",
  "الاسكندرية",
  "الجيزة",
  "الدقهلية",
  "البحر الأحمر",
  "البحيرة",
  "الفيوم",
  "الغربية",
  "الإسماعيلية",
  "المنيا",
  "الوادي الجديد",
  "السويس",
  "أسوان",
  "أسيوط",
  "الأقصر",
  "بورسعيد",
  "جنوب سيناء",
  "دمياط",
  "سوهاج",
  "شمال سيناء",
  "قنا",
  "كفر الشيخ",
  "مطروح",
  "القليوبية",
  "الشرقية",
];

let citiesEng = [
  "menofia",
  "cairo",
  "alexandria",
  "giza",
  "dakahlia",
  "red",
  "beheira",
  "fayoum",
  "gharbia",
  "ismailia",
  "minya",
  "new valley",
  "suez",
  "aswan",
  "assiut",
  "luxor",
  "portsaid",
  "south sinai",
  "damietta",
  "sohag",
  "north sinai",
  "qena",
  "kafr el sheikh",
  "matrouh",
  "qalyubia",
  "sharqia",
]


document.getElementById("clock").innerHTML = new Date().toLocaleTimeString('en-EG', { hour: 'numeric', minute: 'numeric', second: 'numeric' , hour12: true });

setInterval(() => {
  document.getElementById("clock").innerHTML = new Date().toLocaleTimeString('en-EG', { hour: 'numeric', minute: 'numeric', second: 'numeric' , hour12: true });
}, 1000);


cities.map((city) => {
  let content = `<option value="${city}">${city}</option>`;
  document.getElementById("cities").innerHTML += content;
})

document.getElementById("cities").addEventListener("change", () => {
  // console.log(document.getElementById("cities").value);
  let selectedCity = document.getElementById("cities").value;
  
  document.querySelector(".city-name").innerHTML = selectedCity;
  
  
  let cityIndex = cities.indexOf(selectedCity); // 2
  let cityNameEng = citiesEng[cityIndex]; // "alexandria"
  getPrayerTimes(cityNameEng);
  
})

function getPrayerTimes(cityName) {

  let params = {
    country: "eg",
    city: cityName,
  };

  axios
    .get("https://api.aladhan.com/v1/timingsByCity", {
      params: params,
    })
    .then(function (response) {
      const timings = response.data.data.timings;

      const date = response.data.data.date.hijri;
      const weekday = date.weekday.ar + ", " + date.day + " " + date.month.ar + " " + date.year;

      document.getElementById("gregorian-date").innerHTML = response.data.data.date.gregorian.date;

      document.getElementById("date").innerText = weekday;
      
      console.log(response.data.data.date.hijri.month.number);
      showQuranVerseIfSacredMonth(response.data.data.date.hijri.month.number);

      document.getElementById("fajr").innerText    = to12Hour(timings.Fajr);
      document.getElementById("sun").innerText     = to12Hour(timings.Sunrise);
      document.getElementById("dhuhr").innerText   = to12Hour(timings.Dhuhr);
      document.getElementById("asr").innerText     = to12Hour(timings.Asr);
      document.getElementById("maghrib").innerText = to12Hour(timings.Maghrib);
      document.getElementById("isha").innerText    = to12Hour(timings.Isha);


    })
    .catch(function (error) {
      console.log(error);
    });
}

function to12Hour(hour24) {
  let [hours, minutes] = hour24.split(':').map(Number);
  let period = hours >= 12 ? 'م' : 'ص';
  hours = hours % 12 || 12; // Convert to 12-hour format
  return `${hours}:${minutes.toString().padStart(2, '0')} ${period}`;
}

function showQuranVerseIfSacredMonth(hijriMonth) {
  const sacredMonth = [1, 7, 11, 12];
  const quranVerse = document.getElementById("quran-verse");

  if (sacredMonth.includes(hijriMonth)) {
    quranVerse.style.display = "block";
  } else {
    quranVerse.style.display = "none";
  }
}

getPrayerTimes("menofia");