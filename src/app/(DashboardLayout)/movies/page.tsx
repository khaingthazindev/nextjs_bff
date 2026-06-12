import PageContainer from '@/app/(DashboardLayout)/components/container/PageContainer';
import MovieListUI from "@/app/(DashboardLayout)/movies/MovieListUI";
import {getAllMovies} from "@/lib/api/movieApi";

const MoviePage = async () => {
  
  let movies = await getAllMovies();
  return (
    <PageContainer title="Movie List" description="this is Sample page">
      <MovieListUI movies={movies} />
    </PageContainer>
  );
};

export default MoviePage;

