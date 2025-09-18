# Weather App

A simple and user-friendly weather application built with Python. This app allows users to get real-time weather information for any city, providing details like temperature, humidity, wind speed, and more.

## Features

- Search weather by city name
- Real-time temperature and weather conditions
- Displays humidity, wind speed, and other details
- Simple, clean, and intuitive user interface

## Installation

1. **Clone the repository:**

   ```bash
   git clone https://github.com/AkuSenpai/Weather-app.git
   cd Weather-app
   ```

2. **Install required dependencies:**

   > Requirements may vary depending on your implementation. Commonly, you might need:
   - `requests` for API calls
   - `tkinter` for GUI (if using desktop app)
   - `json` (standard library)

   Install `requests` using pip:

   ```bash
   pip install requests
   ```

## Usage

1. **Run the application:**

   ```bash
   python main.py
   ```

2. **Enter the city name** to get the current weather details.

## Configuration

- The application uses a weather API (such as OpenWeatherMap).
- You may need to set your API key in the code (usually in `main.py` or a config file):

   ```python
   API_KEY = 'your_api_key_here'
   ```

- You can get a free API key from [OpenWeatherMap](https://openweathermap.org/api).

## Example

```
Enter city name: London
Temperature: 18°C
Humidity: 73%
Wind Speed: 6 km/h
Weather: Clear
```

## Contributing

Contributions are welcome! Feel free to open issues or submit pull requests.

## License

This project is licensed under the MIT License.

## Author

[**AkuSenpai**](https://github.com/AkuSenpai)
