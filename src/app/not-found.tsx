import Link from "next/link";
import { Box, Button, Typography } from "@mui/material";
import SearchOffIcon from "@mui/icons-material/SearchOff";

export default function NotFound() {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "60vh",
        gap: 2,
        textAlign: "center",
      }}
    >
      <SearchOffIcon sx={{ fontSize: 80 }} color="action" aria-hidden />
      <Typography component="h1" variant="h4">
        Página não encontrada
      </Typography>
      <Typography variant="body1" color="text.secondary">
        O endereço que você acessou não existe ou foi movido.
      </Typography>
      <Link href="/home" style={{ textDecoration: "none" }}>
        <Button variant="contained" size="large" component="span">
          Ir para a página inicial
        </Button>
      </Link>
    </Box>
  );
}
