import { AppBar, Toolbar, Typography, Box, Button } from "@mui/material";
import { Link } from "react-router-dom";

export default function Header() {
  return (
    <AppBar position="static" sx={{ backgroundColor: "#1c1c1c" }}>
      <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
        {/* Logo / Brand Name */}
        <Typography
          variant="h6"
          component={Link}
          to="/"
          sx={{
            textDecoration: "none",
            color: "white",
            fontWeight: "bold",
            letterSpacing: 1,
          }}
        >
          CineFind
        </Typography>

        {/* Navigation Links */}
        <Box>
          <Button
            component={Link}
            to="/"
            sx={{ color: "white", textTransform: "none", fontSize: "1rem" }}
          >
            Home
          </Button>
          <Button
            component={Link}
            to="/top-rated"
            sx={{ color: "white", textTransform: "none", fontSize: "1rem" }}
          >
            Top Rated
          </Button>
          <Button
            component={Link}
            to="/upcoming"
            sx={{ color: "white", textTransform: "none", fontSize: "1rem" }}
          >
            Upcoming
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
