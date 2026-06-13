
import {Button} from '@mui/material';
import PageContainer from '@/app/(DashboardLayout)/components/container/PageContainer';
import { Movie } from '@/app/types/movies';
import {getMovieById} from "@/lib/api/movieApi";
import React from "react";
import NewMovieForm from "@/app/(DashboardLayout)/movies/components/NewMovieForm";


interface MovieEditPageProps {
  params: Promise<{
    id: string; // The dynamic route parameter 'slug'
  }>;
}

const MovieEditPage = async ({params}:MovieEditPageProps) => {
  
  const {id} = await params;
  console.log('Movie Page ',id);
  
  const movie:Movie = await getMovieById(id);
  return (
    <PageContainer title="Movie Edit Page" description="Movie Edit Page">
      <Button
        color="primary"
        variant="contained"
        href={"/movies"}
        type="button"
      >
        Back
      </Button>
      
      <div>
        <NewMovieForm movieToEdit={movie} />
      </div>
    </PageContainer>
  );
};

export default MovieEditPage;