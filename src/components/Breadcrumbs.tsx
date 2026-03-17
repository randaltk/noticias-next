import {
  Breadcrumbs as MuiBreadcrumbs,
  Link as MuiLink,
  Typography,
} from "@mui/material";
import NavigateNextIcon from "@mui/icons-material/NavigateNext";
import Link from "next/link";

export type BreadcrumbItem = {
  label: string;
  href?: string;
};

type BreadcrumbsProps = {
  items: BreadcrumbItem[];
};

export default function Breadcrumbs({ items }: BreadcrumbsProps) {
  return (
    <MuiBreadcrumbs
      separator={<NavigateNextIcon fontSize="small" aria-hidden />}
      aria-label="Navegação breadcrumb"
      sx={{ mb: 2 }}
    >
      {items.map((item, index) => {
        const isLast = index === items.length - 1;
        if (item.href && !isLast) {
          return (
            <Link key={item.href} href={item.href}>
              <MuiLink
                component="span"
                underline="hover"
                color="inherit"
                sx={{ "&:focus-visible": { outline: "2px solid" } }}
              >
                {item.label}
              </MuiLink>
            </Link>
          );
        }
        return (
          <Typography key={item.label} color="text.primary" fontWeight={500}>
            {item.label}
          </Typography>
        );
      })}
    </MuiBreadcrumbs>
  );
}
