import { useState, useEffect } from "react";
import instance from "../axios";
import MovieCard from "./MovieCard";
import {
  Typography,
  Grid,
  Box,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Pagination,
} from "@mui/material";

export default function Upcoming() {
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);
  const [lang, setLang] = useState("en");
  const [totalPages, setTotalPages] = useState(1);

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

  useEffect(() => {
    const fetchMovies = async () => {
      const today = new Date().toISOString().split("T")[0];

      const res = await instance.get("/discover/movie", {
        params: {
          "primary_release_date.gte": today,
          sort_by: "primary_release_date.asc",
          language: "en-US",
          with_original_language: lang,
          page: page,
        },
      });
      setMovies(res.data.results);
      setTotalPages(res.data.total_pages > 500 ? 500 : res.data.total_pages);
    };

    fetchMovies();
  }, [page, lang]);

  return (
    <Box sx={{ px: 2, py: 4 }}>
      {/* Title */}
      <Typography variant="h4" fontWeight="bold" mb={3}>
        Upcoming Movies
      </Typography>

      {/* Language Selector */}
      <FormControl size="small" sx={{ minWidth: 150, mb: 3 }}>
        <InputLabel>Language</InputLabel>
        <Select
          value={lang}
          onChange={(e) => {
            setLang(e.target.value);
            setPage(1);
          }}
        >
          {languages.map((language) => (
            <MenuItem key={language.code} value={language.code}>
              {language.name}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      {/* Movie Grid */}
      <Grid container spacing={2}>
        {movies.map((movie) => (
          <Grid item xs={12} sm={6} md={4} lg={3} key={movie.id}>
            <MovieCard movie={movie} />
          </Grid>
        ))}
      </Grid>

      {/* Pagination */}
      <Box display="flex" justifyContent="center" mt={4}>
        <Pagination
          count={totalPages}
          page={page}
          onChange={(e, value) => {
            setPage(value);
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          color="primary"
        />
      </Box>
    </Box>
  );
}
