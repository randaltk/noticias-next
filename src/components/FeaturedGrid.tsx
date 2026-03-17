import { Box, Grid } from "@mui/material";
import NewsCard from "./NewsCard";
import type { Noticia } from "@/data/noticias";

type FeaturedGridProps = {
  noticias: Noticia[];
};

export default function FeaturedGrid({ noticias }: FeaturedGridProps) {
  if (noticias.length === 0) return null;

  return (
    <Box
      component="section"
      aria-label="Notícias em destaque"
      sx={{ mb: 4 }}
    >
      <Grid container spacing={2}>
        {noticias.slice(0, 4).map((n) => (
          <Grid size={{ xs: 12, sm: 6, md: 3 }} key={n.slug}>
            <NewsCard
              slug={n.slug}
              title={n.title}
              excerpt={n.excerpt}
              imageUrl={n.imageUrl}
              imageAlt={n.imageAlt}
              category={n.category}
              date={n.date}
            />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
