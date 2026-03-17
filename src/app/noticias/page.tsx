import type { Metadata } from "next";
import { Typography, Box, Chip, Stack } from "@mui/material";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import NewsCard from "@/components/NewsCard";
import { noticias, CATEGORIAS_FILTRO, getNoticiasByCategory } from "@/data/noticias";

export const metadata: Metadata = {
  title: "Notícias | Portal de Notícias",
  description: "Todas as notícias publicadas",
};

type Props = {
  searchParams: Promise<{ categoria?: string }>;
};

export default async function NoticiasPage({ searchParams }: Props) {
  const { categoria } = await searchParams;
  const lista = categoria
    ? getNoticiasByCategory(categoria)
    : noticias;

  return (
    <>
      <Breadcrumbs
        items={[
          { label: "Home", href: "/home" },
          ...(categoria ? [{ label: "Notícias", href: "/noticias" }, { label: categoria } as const] : [{ label: "Notícias" }]),
        ]}
      />
      <Typography component="h1" variant="h4" gutterBottom>
        {categoria ? `Notícias: ${categoria}` : "Notícias"}
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>
        {categoria
          ? `Mostrando notícias da categoria ${categoria}.`
          : "Navegue por todas as nossas publicações ou filtre por categoria."}
      </Typography>
      <Stack direction="row" flexWrap="wrap" gap={1} sx={{ mb: 3 }}>
        {CATEGORIAS_FILTRO.map((cat) => (
          <Link
            key={cat}
            href={categoria === cat ? "/noticias" : `/noticias?categoria=${encodeURIComponent(cat)}`}
            style={{ textDecoration: "none" }}
          >
            <Chip
              label={cat}
              variant={categoria === cat ? "filled" : "outlined"}
              color="primary"
              clickable
            />
          </Link>
        ))}
      </Stack>
      <section aria-label="Lista de notícias">
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
            gap: 3,
          }}
        >
          {lista.map((noticia) => (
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
      </section>
    </>
  );
}
