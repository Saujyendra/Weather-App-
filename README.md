# 🌤 Weather App (Full Stack)

A modern full-stack weather application that allows users to check real-time weather information of any city.

Built using **HTML, CSS, JavaScript (Frontend)** and **Node.js with Express (Backend)**.

---

## 🚀 Features

* 🌍 Search weather by city name
* 🌡️ Real-time temperature display
* ☁️ Weather condition (Sunny, Cloudy, Rainy, etc.)
* 🤒 Feels-like temperature
* 💧 Humidity information
* ❌ Error handling for invalid cities
* 📱 Responsive and clean UI

---

## 🛠️ Tech Stack

* Frontend: HTML, CSS, JavaScript
* Backend: Node.js, Express.js
* API: WeatherAPI
* Tools: Axios, dotenv, CORS

---

## 📁 Project Structure

```
weather-app/
│── index.html
│── style.css
│── script.js
│── server.js
│── package.json
│── .env
│── .gitignore
│── README.md
```

---

## ⚙️ Setup Instructions

### 1️⃣ Clone the repository

```
git clone https://github.com/your-username/weather-app.git
cd weather-app
```

---

### 2️⃣ Install dependencies

```
npm install
```

---

### 3️⃣ Add your API key

Create a `.env` file in the root folder and add:

```
API_KEY=your_api_key_here
```

---

### 4️⃣ Run the backend server

```
node server.js
```

Server will run on:

```
http://localhost:3000
```

---

### 5️⃣ Run the frontend

Open `index.html` in browser or use Live Server.

---

## 🌐 How it Works

1. User enters a city name
2. Frontend sends request to backend
3. Backend fetches data from WeatherAPI
4. Weather data is returned and displayed on UI

---

## 🔐 Security Note

* API key is stored securely using `.env`
* `.env` file is excluded using `.gitignore`
* API key is NOT exposed in frontend

---

## 🚀 Future Improvements

* 📍 Auto-detect user location
* 🌦️ Weather icons and animations
* 📊 More weather details (wind speed, pressure)
* 🌐 Deploy full app online

---

## 🙌 Acknowledgement

* Weather data provided by WeatherAPI

---

## 📌 Author

Made with 💻 by [Your Name]
