import type { Metadata } from "next";
import { Box, Grid, Typography } from "@mui/material";
import Image from "next/image";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import NewsCard from "@/components/NewsCard";
import HeroSection from "@/components/HeroSection";
import LiveSection from "@/components/LiveSection";
import WebstoriesCarousel from "@/components/WebstoriesCarousel";
import FeaturedGrid from "@/components/FeaturedGrid";
import ReviewSection from "@/components/ReviewSection";
import SectionTitle from "@/components/SectionTitle";
import {
  noticias,
  getNoticiasDestaque,
  getNoticiasWebstory,
  getNoticiasReview,
} from "@/data/noticias";

export const metadata: Metadata = {
  title: "Home | Portal de Notícias",
  description: "Confira as últimas notícias em destaque",
};

export default function HomePage() {
  const destaque = getNoticiasDestaque();
  const webstories = getNoticiasWebstory();
  const review = getNoticiasReview();

  const [heroNoticia, mainRowNoticia, ...restDestaque] = destaque;
  const usedSlugs = new Set([
    heroNoticia?.slug,
    mainRowNoticia?.slug,
    ...restDestaque.map((n) => n.slug),
  ]);
  const gridNoticias = noticias.filter((n) => !usedSlugs.has(n.slug)).slice(0, 4);
  const ultimas = noticias.filter(
    (n) =>
      n.slug !== heroNoticia?.slug &&
      n.slug !== mainRowNoticia?.slug &&
      !gridNoticias.find((g) => g.slug === n.slug)
  );

  return (
    <>
      <Breadcrumbs items={[{ label: "Home" }]} />
      <Box sx={{ px: { xs: 0, sm: 0 }, py: 0 }}>
        {/* Hero - destaque principal */}
        {heroNoticia && (
          <Box sx={{ mb: 3 }}>
            <HeroSection noticia={heroNoticia} />
          </Box>
        )}

        {/* Linha: Destaque secundário + Ao vivo */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid size={{ xs: 12, md: 7 }}>
            {mainRowNoticia && (
              <Box
                component="article"
                sx={{
                  borderRadius: 2,
                  overflow: "hidden",
                  bgcolor: "background.paper",
                  border: "1px solid",
                  borderColor: "divider",
                  height: "100%",
                }}
              >
                <Link
                  href={`/noticias/${mainRowNoticia.slug}`}
                  style={{ textDecoration: "none", color: "inherit", display: "block" }}
                >
                  <Box sx={{ position: "relative", height: 220, bgcolor: "grey.200" }}>
                    <Image
                      src={mainRowNoticia.imageUrl}
                      alt={mainRowNoticia.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      style={{ objectFit: "cover" }}
                    />
                  </Box>
                  <Box sx={{ p: 2 }}>
                    <Typography
                      variant="caption"
                      color="primary"
                      fontWeight={700}
                      sx={{ textTransform: "uppercase", letterSpacing: "0.06em" }}
                    >
                      {mainRowNoticia.category}
                    </Typography>
                    <Typography
                      component="h2"
                      variant="h5"
                      sx={{ fontWeight: 700, mt: 0.5, lineHeight: 1.25 }}
                    >
                      {mainRowNoticia.title}
                    </Typography>
                    <Typography variant="body1" color="text.secondary" sx={{ mt: 1 }}>
                      {mainRowNoticia.excerpt}
                    </Typography>
                  </Box>
                </Link>
              </Box>
            )}
          </Grid>
          <Grid size={{ xs: 12, md: 5 }}>
            <LiveSection />
          </Grid>
        </Grid>

        {/* Grid de 4 notícias relacionadas */}
        {gridNoticias.length > 0 && (
          <FeaturedGrid noticias={gridNoticias} />
        )}

        {/* Webstories - carrossel */}
        <WebstoriesCarousel noticias={webstories} />

        {/* Review - grid misto */}
        <ReviewSection noticias={review} />

        {/* Últimas notícias */}
        <Box component="section" aria-label="Últimas notícias" sx={{ mb: 4 }}>
          <SectionTitle title="Últimas notícias" />
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
              gap: 3,
            }}
          >
            {ultimas.map((noticia) => (
              <NewsCard
                key={noticia.slug}
                slug={noticia.slug}
                title={noticia.title}
                excerpt={noticia.excerpt}
                imageUrl={noticia.imageUrl}
                imageAlt={noticia.imageAlt}
                category={noticia.category}
                date={noticia.date}
              />
            ))}
          </Box>
        </Box>
      </Box>
    </>
  );
}
