import { Box, Grid, Typography } from "@mui/material";
import Image from "next/image";
import Link from "next/link";
import type { Noticia } from "@/data/noticias";
import SectionTitle from "./SectionTitle";

type ReviewSectionProps = {
  noticias: Noticia[];
};

export default function ReviewSection({ noticias }: ReviewSectionProps) {
  if (noticias.length === 0) return null;

  const [first, second, ...rest] = noticias;

  return (
    <Box component="section" aria-label="Review" sx={{ mb: 4 }}>
      <SectionTitle title="Review" />
      <Grid container spacing={2}>
        <Grid size={{ xs: 12, md: 6 }}>
          <Grid container spacing={2}>
            {first && (
              <Grid size={12}>
                <ReviewCard noticia={first} size="large" />
              </Grid>
            )}
            {second && (
              <Grid size={12}>
                <ReviewCard noticia={second} size="large" />
              </Grid>
            )}
          </Grid>
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
            {rest.map((n) => (
              <ReviewCard key={n.slug} noticia={n} size="small" />
            ))}
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
}

function ReviewCard({
  noticia,
  size,
}: {
  noticia: Noticia;
  size: "large" | "small";
}) {
  const isLarge = size === "large";
  return (
    <Link
      href={`/noticias/${noticia.slug}`}
      style={{ textDecoration: "none", color: "inherit" }}
    >
      <Box
        sx={{
          display: "flex",
          flexDirection: isLarge ? "column" : "row",
          gap: 2,
          borderRadius: 2,
          overflow: "hidden",
          bgcolor: "background.paper",
          border: "1px solid",
          borderColor: "divider",
          transition: "box-shadow 0.2s",
          "&:hover": { boxShadow: 2 },
        }}
      >
        <Box
          sx={{
            position: "relative",
            width: isLarge ? "100%" : 160,
            minWidth: isLarge ? undefined : 160,
            height: isLarge ? 220 : 120,
            bgcolor: "grey.200",
          }}
        >
          <Image
            src={noticia.imageUrl}
            alt={noticia.imageAlt}
            fill
            sizes={isLarge ? "(max-width: 768px) 100vw, 50vw" : "160px"}
            style={{ objectFit: "cover" }}
          />
        </Box>
        <Box sx={{ p: 2, flex: 1, minWidth: 0 }}>
          <Typography variant="caption" color="primary" fontWeight={600}>
            {noticia.category}
          </Typography>
          <Typography
            component="h3"
            variant={isLarge ? "h6" : "subtitle1"}
            sx={{
              fontWeight: 600,
              mt: 0.5,
              display: "-webkit-box",
              WebkitLineClamp: isLarge ? 2 : 2,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
            }}
          >
            {noticia.title}
          </Typography>
          {isLarge && (
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{
                mt: 1,
                display: "-webkit-box",
                WebkitLineClamp: 2,
                WebkitBoxOrient: "vertical",
                overflow: "hidden",
              }}
            >
              {noticia.excerpt}
            </Typography>
          )}
        </Box>
      </Box>
    </Link>
  );
}
