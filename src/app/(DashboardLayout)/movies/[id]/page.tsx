import PageContainer from '@/app/(DashboardLayout)/components/container/PageContainer';
import MovieDetailUI from "@/app/(DashboardLayout)/movies/components/MovieDetailUI";
import {getMovieById} from "@/lib/api/movieApi";
import {Button, Grid} from "@mui/material";
import React from "react";

interface MovieDetailPageProps {
  params: {
    id: string;
  }
}

const MovieDetailPage = async ({params}: MovieDetailPageProps) => {
  const {id} = await params;
  let movie = await getMovieById(id);
  
  return (
    <PageContainer title="Movie List" description="this is Sample page">
      <Button
        color="primary"
        variant="contained"
        href={`/movies`}
        type="submit"
        style={{marginBottom: "10px"}}
      >
        Back
      </Button>
      {
        movie && <MovieDetailUI movie={movie} />
      }
    </PageContainer>
  );
};

export default MovieDetailPage;

