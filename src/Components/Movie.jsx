import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import instance from "../axios";

import {
  Container,
  Typography,
  Box,
  Grid,
  CardMedia,
  Chip,
  Divider,
} from "@mui/material";

function Movie() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    const fetchMovie = async () => {
      const res = await instance.get(`/movie/${id}`);
      setMovie(res.data);
    };
    fetchMovie();
  }, [id]);

  if (!movie) return <Typography>Loading...</Typography>;

  return (
    <Container maxWidth="md" sx={{ mt: 4 }}>
      <Grid container spacing={4}>
        <Grid item xs={12} md={4}>
          <CardMedia
            component="img"
            image={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
            alt={movie.title}
            sx={{ borderRadius: 2, boxShadow: 3 }}
          />
        </Grid>

        <Grid item xs={12} md={8}>
          <Typography variant="h4" gutterBottom>
            {movie.title}
          </Typography>

          <Typography variant="subtitle1" color="text.secondary" gutterBottom>
            {movie.tagline}
          </Typography>

          <Typography variant="body1" gutterBottom>
            {movie.overview}
          </Typography>

          <Box mt={2}>
            <Chip label={`⭐ ${movie.vote_average}`} sx={{ mr: 1 }} />
            <Chip label={`Votes: ${movie.vote_count}`} sx={{ mr: 1 }} />
            <Chip label={`Popularity: ${movie.popularity}`} sx={{ mr: 1 }} />
          </Box>

          <Divider sx={{ my: 2 }} />

          <Typography variant="body2">
            <strong>Genres:</strong>{" "}
            {movie.genres.map((g) => g.name).join(", ")}
          </Typography>
          <Typography variant="body2">
            <strong>Release Date:</strong> {movie.release_date}
          </Typography>
          <Typography variant="body2">
            <strong>Runtime:</strong> {movie.runtime} mins
          </Typography>
          <Typography variant="body2">
            <strong>Status:</strong> {movie.status}
          </Typography>
          <Typography variant="body2">
            <strong>Budget:</strong> ${movie.budget?.toLocaleString()}
          </Typography>
          <Typography variant="body2">
            <strong>Revenue:</strong> ${movie.revenue?.toLocaleString()}
          </Typography>
          <Typography variant="body2">
            <strong>Production Companies:</strong>{" "}
            {movie.production_companies.map((c) => c.name).join(", ")}
          </Typography>
          <Typography variant="body2">
            <strong>Countries:</strong>{" "}
            {movie.production_countries.map((c) => c.name).join(", ")}
          </Typography>
          <Typography variant="body2">
            <strong>Languages:</strong>{" "}
            {movie.spoken_languages.map((l) => l.name).join(", ")}
          </Typography>
        </Grid>
      </Grid>
    </Container>
  );
}

export default Movie;
