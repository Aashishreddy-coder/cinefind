import { useState, useEffect } from "react";
import instance from "../axios";
import MovieCard from "./MovieCard";
import {
  Box,
  TextField,
  Grid,
  Pagination,
  Typography,
  CircularProgress,
} from "@mui/material";

function Home() {
  const [movies, setMovies] = useState([]);
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const delay = setTimeout(() => {
      const fetchMovies = async () => {
        try {
          setLoading(true);
          let res;
          if (query.trim() === "") {
            res = await instance.get("/movie/popular", {
              params: {
                language: "en-US",
                page: page,
                "vote_count.gte ": 1000,
              },
            });
          } else {
            res = await instance.get("/search/movie", {
              params: { query: query, page: page },
            });
          }
          setMovies(res.data.results);
        } catch (err) {
          console.error("Failed to fetch movies:", err);
        } finally {
          setLoading(false);
        }
      };
      fetchMovies();
    }, 400);

    return () => clearTimeout(delay);
  }, [query, page]);

  return (
    <Box sx={{ padding: 3 }}>
      <Typography variant="h4" gutterBottom align="center" fontWeight="bold">
        CineFind
      </Typography>

      {/* Search Input */}
      <Box display="flex" justifyContent="center" mb={3}>
        <TextField
          variant="outlined"
          placeholder="Search for movies..."
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setPage(1);
          }}
          sx={{ width: "100%", maxWidth: 400 }}
        />
      </Box>

      {/* Loader */}
      {loading && (
        <Box display="flex" justifyContent="center" mt={5}>
          <CircularProgress />
        </Box>
      )}

      {/* Movie List */}
      {!loading && (
        <Grid container spacing={3}>
          {movies.map((movie) => (
            <Grid item xs={12} sm={6} md={4} lg={3} key={movie.id}>
              <MovieCard movie={movie} />
            </Grid>
          ))}
        </Grid>
      )}

      {/* Pagination */}
      {movies.length > 0 && (
        <Box display="flex" justifyContent="center" mt={4}>
          <Pagination
            count={200}
            page={page}
            onChange={(event, value) => {
              setPage(value);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            color="primary"
            size="large"
          />
        </Box>
      )}
    </Box>
  );
}

export default Home;
