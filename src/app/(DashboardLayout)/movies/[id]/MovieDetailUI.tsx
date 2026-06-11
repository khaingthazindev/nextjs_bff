import {Movie} from "@/app/types/movies";
import {Avatar, CardContent, Fab, Grid, Rating, Tooltip, Typography} from "@mui/material";
import BlankCard from "@/app/(DashboardLayout)/components/shared/BlankCard";
import Link from "next/link";
import {IconBasket} from "@tabler/icons-react";
import {Stack} from "@mui/system";

interface MovieDetailUIProps {
  movie: Movie;
}

export default function MovieDetailUI({ movie }: MovieDetailUIProps)
{
  return (
    <Grid container spacing={3}>
      <Grid
        size={{
          xs: 12,
          md: 4,
          lg: 3,
        }}
      >
        <BlankCard>
          <Typography component="div">
            <Avatar
              src={'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSB0EauJ-GS2AAHkgPFd-migRC6Lr92M5HRkA&s'}
              variant="square"
              sx={{
                height: 250,
                width: "100%",
              }}
            />
          </Typography>
          {/*<Tooltip title="Add To Cart">*/}
          {/*  <Fab*/}
          {/*    size="small"*/}
          {/*    color="primary"*/}
          {/*    sx={{ bottom: "75px", right: "15px", position: "absolute" }}*/}
          {/*  >*/}
          {/*    <IconBasket size="16" />*/}
          {/*  </Fab>*/}
          {/*</Tooltip>*/}
          <CardContent sx={{ p: 3, pt: 2 }}>
            <Typography variant="h6">{movie.title}</Typography>
            <Stack
              direction="row"
              alignItems="center"
              justifyContent="space-between"
              mt={1}
            >
              <Stack direction="row" alignItems="center">
                <Typography variant="h6">{movie.year}</Typography>
              </Stack>
              <Stack direction="row" alignItems="center">
                <Typography variant="h6">{movie?.director?.name}</Typography>
              </Stack>
            </Stack>
          </CardContent>
        </BlankCard>
      </Grid>
    </Grid>
  )
}