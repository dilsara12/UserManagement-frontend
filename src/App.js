import { useNavigate } from "react-router-dom";
import { Box, Button, Typography } from "@mui/material";
import bgImage from "./assets/img/backgroung.jpg";

function App() {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "linear-gradient(to right, #6dd5fa, #2980b9)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        color: "#fff",
        textAlign: "center",
        backgroundImage:`url(${bgImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        p: 3,
      }}
    >
      <Typography
        variant="h3"
        sx={{ fontWeight: "bold", mb: 4, textShadow: "2px 2px 6px #00000055" }}
      >
         Welcome to DSD Solution
      </Typography>

      <Button
        variant="contained"
        size="large"
        sx={{
          bgcolor: "#00c6e6",
          color: "#000",
          borderRadius: "25px",
          px: 4,
          py: 1,
          fontWeight: "bold",
          boxShadow: "0 6px 15px rgba(0,0,0,0.2)",
          "&:hover": {
            bgcolor: "#00a5c4",
            transform: "scale(1.05)",
            transition: "0.3s",
          },
        }}
        onClick={() => navigate("/Users")}
      >
        View Users
      </Button>
    </Box>
  );
}

export default App;
