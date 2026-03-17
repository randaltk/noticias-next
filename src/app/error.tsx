"use client";

import { useEffect } from "react";
import { Box, Button, Typography } from "@mui/material";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: 280,
        gap: 2,
        textAlign: "center",
      }}
      role="alert"
    >
      <ErrorOutlineIcon color="error" sx={{ fontSize: 48 }} aria-hidden />
      <Typography variant="h6">Algo deu errado</Typography>
      <Typography variant="body2" color="text.secondary">
        Ocorreu um erro ao carregar esta página.
      </Typography>
      <Button variant="contained" onClick={reset}>
        Tentar novamente
      </Button>
    </Box>
  );
}
