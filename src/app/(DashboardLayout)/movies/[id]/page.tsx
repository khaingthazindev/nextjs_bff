import PageContainer from '@/app/(DashboardLayout)/components/container/PageContainer';
import MovieDetailUI from "@/app/(DashboardLayout)/movies/[id]/MovieDetailUI";
import {getMovieById} from "@/app/api/movieApi";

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
      <h1>Detail</h1>
      {
        movie && <MovieDetailUI movie={movie} />
      }
    </PageContainer>
  );
};

export default MovieDetailPage;

