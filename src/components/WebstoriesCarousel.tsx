"use client";

import { Box, IconButton, Typography } from "@mui/material";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import type { Noticia } from "@/data/noticias";
import SectionTitle from "./SectionTitle";

type WebstoriesCarouselProps = {
  noticias: Noticia[];
};

export default function WebstoriesCarousel({ noticias }: WebstoriesCarouselProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: "left" | "right") => {
    if (!scrollRef.current) return;
    const step = 280;
    scrollRef.current.scrollBy({ left: dir === "left" ? -step : step, behavior: "smooth" });
  };

  if (noticias.length === 0) return null;

  return (
    <Box component="section" aria-label="Webstories" sx={{ mb: 4 }}>
      <SectionTitle
        title="Webstories"
        action={
          <Box sx={{ display: "flex", gap: 0.5 }}>
            <IconButton size="small" aria-label="Anterior" onClick={() => scroll("left")}>
              <ChevronLeftIcon />
            </IconButton>
            <IconButton size="small" aria-label="Próximo" onClick={() => scroll("right")}>
              <ChevronRightIcon />
            </IconButton>
          </Box>
        }
      />
      <Box
        ref={scrollRef}
        sx={{
          display: "flex",
          gap: 2,
          overflowX: "auto",
          scrollSnapType: "x mandatory",
          pb: 1,
          "&::-webkit-scrollbar": { height: 6 },
          "&::-webkit-scrollbar-thumb": { bgcolor: "grey.400", borderRadius: 3 },
        }}
      >
        {noticias.map((n) => (
          <Link
            key={n.slug}
            href={`/noticias/${n.slug}`}
            style={{
              textDecoration: "none",
              color: "inherit",
              flexShrink: 0,
              scrollSnapAlign: "start",
            }}
          >
            <Box
              sx={{
                width: 200,
                borderRadius: 2,
                overflow: "hidden",
                bgcolor: "grey.900",
                boxShadow: 2,
                transition: "transform 0.2s",
                "&:hover": { transform: "scale(1.02)" },
              }}
            >
              <Box sx={{ position: "relative", height: 260, bgcolor: "grey.800" }}>
                <Image
                  src={n.imageUrl}
                  alt={n.imageAlt}
                  fill
                  sizes="200px"
                  style={{ objectFit: "cover" }}
                />
                <Box
                  sx={{
                    position: "absolute",
                    bottom: 0,
                    left: 0,
                    right: 0,
                    background: "linear-gradient(transparent, rgba(0,0,0,0.9))",
                    p: 1.5,
                  }}
                >
                  <Typography
                    variant="body2"
                    sx={{
                      color: "#fff",
                      fontWeight: 600,
                      lineHeight: 1.3,
                      display: "-webkit-box",
                      WebkitLineClamp: 3,
                      WebkitBoxOrient: "vertical",
                      overflow: "hidden",
                    }}
                  >
                    {n.title}
                  </Typography>
                </Box>
              </Box>
            </Box>
          </Link>
        ))}
      </Box>
    </Box>
  );
}
