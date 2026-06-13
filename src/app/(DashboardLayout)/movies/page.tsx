import PageContainer from '@/app/(DashboardLayout)/components/container/PageContainer';
import MovieListUI from "@/app/(DashboardLayout)/movies/components/MovieListUI";
import {getAllMovies} from "@/lib/api/movieApi";
import {Button} from "@mui/material";
import React from "react";

const MoviePage = async () => {
  
  let movies = await getAllMovies();
  return (
    <PageContainer title="Movie List" description="this is Sample page">
      <Button
        color="primary"
        variant="contained"
        href={`/movies/new`}
        type="submit"
        style={{marginBottom: "10px"}}
      >
        New Movie
      </Button>
      <MovieListUI movies={movies} />
    </PageContainer>
  );
};

export default MoviePage;

