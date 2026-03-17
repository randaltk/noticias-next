import { Box, Typography } from "@mui/material";
import Image from "next/image";
import Link from "next/link";
import type { Noticia } from "@/data/noticias";

type HeroSectionProps = {
  noticia: Noticia;
};

export default function HeroSection({ noticia }: HeroSectionProps) {
  return (
    <Box
      component="section"
      aria-label="Destaque principal"
      sx={{
        position: "relative",
        borderRadius: 2,
        overflow: "hidden",
        bgcolor: "grey.200",
        mb: 3,
      }}
    >
      <Link href={`/noticias/${noticia.slug}`} style={{ textDecoration: "none", color: "inherit" }}>
        <Box
          sx={{
            position: "relative",
            height: { xs: 280, sm: 360, md: 420 },
          }}
        >
          <Image
            src={noticia.imageUrl}
            alt={noticia.imageAlt}
            fill
            sizes="100vw"
            priority
            style={{ objectFit: "cover" }}
          />
          <Box
            sx={{
              position: "absolute",
              bottom: 0,
              left: 0,
              right: 0,
              background: "linear-gradient(transparent 0%, rgba(0,0,0,0.85) 100%)",
              p: 2.5,
              pt: 4,
            }}
          >
            <Typography
              variant="caption"
              sx={{
                color: "primary.light",
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "0.08em",
              }}
            >
              {noticia.category}
            </Typography>
            <Typography
              component="h2"
              variant="h4"
              sx={{
                color: "#fff",
                fontWeight: 700,
                lineHeight: 1.2,
                mt: 0.5,
                "&:hover": { textDecoration: "underline" },
              }}
            >
              {noticia.title}
            </Typography>
            <Typography
              variant="body2"
              sx={{ color: "grey.300", mt: 1, display: { xs: "none", sm: "block" } }}
            >
              {noticia.excerpt}
            </Typography>
          </Box>
        </Box>
      </Link>
    </Box>
  );
}
