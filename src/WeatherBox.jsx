import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";

export default function WeatherBox({ info }) {
  const hot =
    "https://images.unsplash.com/photo-1547899818-c3159263dd1b?q=80&w=1073&auto=format&fit=crop";
  const cold =
    "https://images.unsplash.com/photo-1519944159858-806d435dc86b?w=1000&auto=format&fit=crop&q=60";
  const rainy = 
  "https://images.unsplash.com/photo-1527766833261-b09c3163a791?auto=format&fit=crop&w=1170&q=80";


  return (
    <Card sx={{ maxWidth: 350, borderRadius: 3, boxShadow: 4 }}>
      <CardMedia
        component="img"
        height="200"
        image={
          info.humidity > 80
            ? rainy
            : info.temp > 15
            ? hot
            : cold
        }
        alt="weather"
      />

      <CardContent>
        <Typography variant="h5" gutterBottom>
          {info.city}
        </Typography>

        <Typography variant="h4" sx={{ fontWeight: "bold", mb: 1 }}>
          {info.temp}°C
        </Typography>

        <Typography variant="body1" sx={{ mb: 1 }}>
          {info.weather.toUpperCase()}
        </Typography>

        <Typography variant="body2" sx={{ color: "text.secondary" }}>
          <strong>Feels Like:</strong> {info.feelsLike}°C <br />
          <strong>Min:</strong> {info.tempMin}°C |{" "}
          <strong>Max:</strong> {info.tempMax}°C <br />
          <strong>Humidity:</strong> {info.humidity}%
        </Typography>
      </CardContent>
    </Card>
  );
}
