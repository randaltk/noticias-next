import Card from "@mui/material/Card";
import CardActionArea from "@mui/material/CardActionArea";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import Image from "next/image";
import Link from "next/link";

export type NewsCardProps = {
  slug: string;
  title: string;
  excerpt: string;
  imageUrl: string;
  imageAlt: string;
  category?: string;
  date?: string;
};

export default function NewsCard({
  slug,
  title,
  excerpt,
  imageUrl,
  imageAlt,
  category,
  date,
}: NewsCardProps) {
  return (
    <Card
      component="article"
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
      }}
    >
      <Link href={`/noticias/${slug}`} style={{ textDecoration: "none", color: "inherit" }}>
        <CardActionArea
          component="span"
          sx={{ flexGrow: 1, flexDirection: "column", alignItems: "stretch", display: "block" }}
          aria-label={`Ler notícia: ${title}`}
        >
          <CardMedia
            sx={{
              position: "relative",
              height: 200,
              bgcolor: "grey.200",
            }}
          >
            <Image
              src={imageUrl}
              alt={imageAlt}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              style={{ objectFit: "cover" }}
            />
          </CardMedia>
          <CardContent sx={{ flexGrow: 1 }}>
            {category && (
              <Typography
                variant="caption"
                color="primary"
                fontWeight={600}
                component="span"
                sx={{ display: "block", mb: 0.5 }}
              >
                {category}
              </Typography>
            )}
            <Typography component="h2" variant="h6" gutterBottom>
              {title}
            </Typography>
            {date && (
              <Typography variant="caption" color="text.secondary" component="time">
                {date}
              </Typography>
            )}
            <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
              {excerpt}
            </Typography>
          </CardContent>
        </CardActionArea>
      </Link>
    </Card>
  );
}
