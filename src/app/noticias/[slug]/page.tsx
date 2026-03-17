import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import { Typography, Box } from "@mui/material";
import Breadcrumbs from "@/components/Breadcrumbs";
import { getNoticiaBySlug, noticias } from "@/data/noticias";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return noticias.map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const noticia = getNoticiaBySlug(slug);
  if (!noticia) return { title: "Notícia não encontrada" };
  return {
    title: `${noticia.title} | Portal de Notícias`,
    description: noticia.excerpt,
    openGraph: {
      title: noticia.title,
      description: noticia.excerpt,
      images: [noticia.imageUrl],
    },
  };
}

export default async function NoticiaSlugPage({ params }: Props) {
  const { slug } = await params;
  const noticia = getNoticiaBySlug(slug);
  if (!noticia) notFound();

  return (
    <>
      <Breadcrumbs
        items={[
          { label: "Home", href: "/home" },
          { label: "Notícias", href: "/noticias" },
          { label: noticia.title },
        ]}
      />
      <article>
        <Typography component="h1" variant="h4" gutterBottom>
          {noticia.title}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          <span>{noticia.category}</span> •{" "}
          <time dateTime={noticia.date}>{noticia.date}</time>
        </Typography>
        <Box
          sx={{
            position: "relative",
            width: "100%",
            height: 400,
            mb: 3,
            borderRadius: 2,
            overflow: "hidden",
            bgcolor: "grey.200",
          }}
        >
          <Image
            src={noticia.imageUrl}
            alt={noticia.imageAlt}
            fill
            sizes="(max-width: 768px) 100vw, 800px"
            style={{ objectFit: "cover" }}
            priority
          />
        </Box>
        <Typography component="div" variant="body1" sx={{ whiteSpace: "pre-line" }}>
          {noticia.content}
        </Typography>
      </article>
    </>
  );
}
