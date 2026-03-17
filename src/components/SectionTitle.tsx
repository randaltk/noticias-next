import { Box, Typography } from "@mui/material";

type SectionTitleProps = {
  title: string;
  action?: React.ReactNode;
};

export default function SectionTitle({ title, action }: SectionTitleProps) {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        mb: 2,
      }}
    >
      <Typography
        component="h2"
        variant="h6"
        sx={{
          fontWeight: 700,
          color: "primary.main",
          textTransform: "uppercase",
          letterSpacing: "0.04em",
        }}
      >
        {title}
      </Typography>
      {action}
    </Box>
  );
}
