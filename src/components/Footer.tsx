import {
  Box,
  Container,
  Link as MuiLink,
  Stack,
  Typography,
} from "@mui/material";
import Link from "next/link";

const footerLinks = [
  { label: "Home", href: "/home" },
  { label: "Notícias", href: "/noticias" },
  { label: "FAQ", href: "/faq" },
  { label: "Contato", href: "/contatos" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <Box
      component="footer"
      role="contentinfo"
      sx={{
        py: 4,
        mt: "auto",
        bgcolor: "grey.900",
        color: "grey.300",
      }}
    >
      <Container maxWidth="lg">
        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={3}
          justifyContent="space-between"
          alignItems={{ xs: "center", sm: "flex-start" }}
        >
          <Typography variant="body2">
            © {currentYear} Portal de Notícias. Todos os direitos reservados.
          </Typography>
          <Stack direction="row" spacing={2} component="nav" aria-label="Rodapé">
            {footerLinks.map(({ label, href }) => (
              <Link key={href} href={href}>
                <MuiLink
                  component="span"
                  color="inherit"
                  underline="hover"
                  variant="body2"
                  sx={{ "&:focus-visible": { outline: "2px solid" } }}
                >
                  {label}
                </MuiLink>
              </Link>
            ))}
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
}
