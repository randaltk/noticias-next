"use client";

import { Box, Typography, Button } from "@mui/material";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import LiveTvIcon from "@mui/icons-material/LiveTv";

export default function LiveSection() {
  return (
    <Box
      component="section"
      id="ao-vivo"
      aria-label="Transmissão ao vivo"
      sx={{
        borderRadius: 2,
        overflow: "hidden",
        bgcolor: "grey.900",
        border: "1px solid",
        borderColor: "divider",
      }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 0.5,
          px: 2,
          py: 1,
          borderBottom: "1px solid",
          borderColor: "divider",
          bgcolor: "grey.800",
        }}
      >
        <Box
          sx={{
            width: 8,
            height: 8,
            borderRadius: "50%",
            bgcolor: "error.main",
            animation: "pulse 1.5s ease-in-out infinite",
            "@keyframes pulse": {
              "0%, 100%": { opacity: 1 },
              "50%": { opacity: 0.4 },
            },
          }}
        />
        <Typography variant="caption" fontWeight={700} color="grey.300">
          AO VIVO
        </Typography>
      </Box>
      <Box
        sx={{
          position: "relative",
          aspectRatio: "16/9",
          bgcolor: "grey.800",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Button
          startIcon={<PlayArrowIcon />}
          variant="contained"
          size="large"
          disabled
          sx={{
            bgcolor: "grey.700",
            color: "grey.400",
            "&:hover": { bgcolor: "grey.600" },
          }}
        >
          Assista ao vivo
        </Button>
        <Typography
          variant="caption"
          sx={{
            position: "absolute",
            bottom: 8,
            left: 12,
            color: "grey.500",
          }}
        >
          Transmissão ao vivo em breve
        </Typography>
      </Box>
      <Box sx={{ px: 2, py: 1.5, borderTop: "1px solid", borderColor: "divider" }}>
        <Typography variant="body2" color="grey.400">
          <LiveTvIcon sx={{ fontSize: 16, verticalAlign: "middle", mr: 0.5 }} />
          Programação ao vivo do Portal de Notícias
        </Typography>
      </Box>
    </Box>
  );
}
