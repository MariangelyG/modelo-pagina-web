import React from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Container,
  Card,
  CardContent,
  Box,
  Grid,
} from "@mui/material";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import paellaImage from './assets/paella.png';
import carneImage from "./assets/carne.png"
import pizzaImage from "./assets/pizza.png"



export const App = () => {
  return (
    <div>
      {/* NAVBAR */}
      <AppBar  sx={{ backgroundColor: "#b71c1c" }}>
        <Toolbar>
          <img
            src="/logo.png"
            alt="Logo"
            style={{ width: 50, marginRight: "10px" }}
          />
          <Typography variant="h4" sx={{ flexGrow: 1, textAlign:"center"}}>
            Restaurante Sabor Casero
          </Typography>
          <Button
            color="inherit"
            startIcon={<WhatsAppIcon />}
            href="https://wa.me/34123456789"
            target="_blank"
          >
            Reservar
          </Button>
        </Toolbar>
      </AppBar>

      {/* HERO SECTION */}
      <Box
        sx={{
          height: "80vh",
          backgroundImage: "url('/hero-food.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          color: "black",
          textAlign: "center",
          
        }}
      >
        <Typography variant="h2" sx={{ fontWeight: "bold", mb: 2,}}>
          Bienvenido a Sabor Casero
        </Typography>
        <Typography variant="h5" sx={{ mb: 4, color:"#5e1414" }}>
          Comida tradicional hecha con amor ❤️
        </Typography>
        <Button
          variant="contained"
          color="success"
          size="large"
          startIcon={<WhatsAppIcon />}
          href="https://wa.me/34123456789"
          target="_blank"
        >
          Haz tu pedido ahora
        </Button>
      </Box>

      {/* SOBRE NOSOTROS */}
      <Container sx={{ mt: 6 }}>
        <Typography variant="h3" align="center" gutterBottom>
          Sobre nosotros
        </Typography>
        <Typography variant="h6" align="center" color="text.secondary" sx={{ mb: 4, color:"#5e1414" }}>
          Somos un restaurante familiar con más de 10 años sirviendo platos deliciosos.
          Nuestra misión es que cada cliente disfrute de una experiencia única,
          ya sea en nuestro local o desde casa.
        </Typography>
      </Container>

      {/* MENÚ DESTACADO */}
      <Container sx={{ mt: 6 }}>
        <Typography variant="h3" align="center" gutterBottom>
          Platos destacados
        </Typography>
        <Grid container spacing={1} sx={{ mt: 2 }} justifyContent="center">
          {[
             { title: "Paella", img: paellaImage }, 
            { title: "Carne Asada", img: carneImage },
            { title: "Pizza Artesanal", img: pizzaImage},
          ].map((dish, index) => (
             <Grid item xs={12} sm={4} key={index}>
              <Card elevation={4}>
                <Box
                  component="img"
                  src={dish.img}
                  alt={dish.title}
                  sx={{ width: "100%", height: 200, objectFit: "cover" }}
                />
                <CardContent>
                  <Typography variant="h6">{dish.title}</Typography>
                  <Typography variant="body2" color="text.secondary">
                    Una receta única que combina tradición y sabor inigualable.
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* UBICACIÓN */}
      <Container sx={{ mt: 6 }}>
        <Typography variant="h4" align="center" gutterBottom sx={{color:"#5e1414"}}>
          Encuéntranos
        </Typography>
        <Box
          component="iframe"
          src="https://maps.google.com/maps?q=calle%20titan%204380%2C%20renca%20Chile&t=&z=13&ie=UTF8&iwloc=&output=embed"
          sx={{ width: "100%", height: 400, border: 0, mt: 2 }}
          allowFullScreen
          loading="lazy"
        />
      </Container>

      {/* FOOTER */}
      <Box
        sx={{
          bgcolor: "#212121",
          color: "white",
          py: 4,
          textAlign: "center",
          mt: 6,
        }}
      >
        <Typography variant="body2">
          © 2025 Restaurante Sabor Casero | Creado por <strong>Technology</strong>
        </Typography>
        <Typography variant="caption" display="block" sx={{ opacity: 0.7, mt: 1 }}>
          Esta página básica es gratuita como muestra de nuestro servicio.  
          Si deseas un diseño más completo y personalizado, contáctanos.
        </Typography>
      </Box>
    </div>
  );
};
