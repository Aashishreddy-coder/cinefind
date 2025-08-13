import React from "react";
import { Link } from "react-router-dom";
import { Card, CardMedia, CardContent, Typography, Box } from "@mui/material";

function MovieCard({ movie }) {
  return (
    <Card
      component={Link}
      to={`/movie/${movie.id}`}
      sx={{
        width: "100%",
        textDecoration: "none",
        borderRadius: 2,
        overflow: "hidden",
        boxShadow: 3,
        transition: "transform 0.2s, box-shadow 0.2s",
        "&:hover": {
          transform: "scale(1.05)",
          boxShadow: 6,
        },
      }}
    >
      {/* Movie Poster */}
      <CardMedia
        component="img"
        height="330"
        image={
          movie.poster_path
            ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
            : "https://via.placeholder.com/500x750?text=No+Image"
        }
        alt={movie.title}
      />

      {/* Movie Title */}
      <CardContent sx={{ p: 1 }}>
        <Typography variant="subtitle1" component="h3" fontWeight="bold" noWrap>
          {movie.title}
        </Typography>

        {/* Release Date */}
        <Typography variant="caption" color="text.secondary">
          {movie.release_date || "Unknown Date"}
        </Typography>
      </CardContent>
    </Card>
  );
}

export default MovieCard;
