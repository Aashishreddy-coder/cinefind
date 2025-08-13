import { useState, useEffect } from "react";
import instance from "../axios";
import MovieCard from "./MovieCard";
import {
  Box,
  Grid,
  Typography,
  Select,
  MenuItem,
  Pagination,
  CircularProgress,
} from "@mui/material";

const languages = [
  { code: "en", name: "English" },
  { code: "hi", name: "Hindi" },
  { code: "ja", name: "Japanese" },
  { code: "ko", name: "Korean" },
  { code: "fr", name: "French" },
  { code: "es", name: "Spanish" },
  { code: "de", name: "German" },
  { code: "te", name: "Telugu" },
  { code: "ta", name: "Tamil" },
];

export default function TopRatedMovies() {
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);
  const [lang, setLang] = useState("en");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const delay = setTimeout(() => {
      const fetchMovies = async () => {
        try {
          setLoading(true);
          const res = await instance.get("/discover/movie", {
            params: {
              sort_by: "vote_average.desc",
              with_original_language: lang,
              "vote_count.gte": lang === "en" ? 1000 : 50,
              page: page,
            },
          });
          setMovies(res.data.results);
        } catch (error) {
          console.error("Error fetching movies:", error);
        } finally {
          setLoading(false);
        }
      };
      fetchMovies();
    }, 400);
    return () => clearTimeout(delay);
  }, [page, lang]);

  return (
    <Box sx={{ padding: 3 }}>
      <Typography variant="h4" gutterBottom align="center" fontWeight="bold">
        Top Rated Movies
      </Typography>

      {/* Language Dropdown */}
      <Box display="flex" justifyContent="center" mb={3}>
        <Select
          value={lang}
          onChange={(e) => {
            setLang(e.target.value);
            setPage(1);
          }}
          sx={{ width: "200px" }}
        >
          {languages.map((l) => (
            <MenuItem key={l.code} value={l.code}>
              {l.name}
            </MenuItem>
          ))}
        </Select>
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
