import {Movie} from "@/app/types/movies";

export interface ReviewApiResponse {
  _id?: string,
  movie: Movie,
  rating: number,
  review: string,
}

export interface Review {
  _id?: string,
  movie: string,
  rating: number,
  review: string,
}