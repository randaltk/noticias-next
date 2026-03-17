"use client";

import MenuIcon from "@mui/icons-material/Menu";
import SearchIcon from "@mui/icons-material/Search";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import LiveTvIcon from "@mui/icons-material/LiveTv";
import {
  AppBar,
  Box,
  IconButton,
  Link as MuiLink,
  Menu,
  MenuItem,
  Toolbar,
  Typography,
} from "@mui/material";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useState } from "react";
import { TOPICOS_DESTAQUE } from "@/data/noticias";

const navItems = [
  { label: "Home", href: "/home" },
  { label: "Notícias", href: "/noticias" },
  { label: "FAQ", href: "/faq" },
  { label: "Contato", href: "/contatos" },
];

const categoriasNav = [
  { label: "Ao vivo", href: "/home#ao-vivo", icon: true },
  { label: "Política", href: "/noticias?categoria=Politica" },
  { label: "Money", href: "/noticias?categoria=Money" },
  { label: "Mundo", href: "/noticias?categoria=Mundo" },
  { label: "Agro", href: "/noticias?categoria=Agro" },
  { label: "Esportes", href: "/noticias?categoria=Esportes" },
  { label: "Viagem & Gastronomia", href: "/noticias?categoria=Cultura" },
];

export default function Header() {
  const pathname = usePathname();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);

  const handleOpenMenu = useCallback((event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  }, []);

  const handleCloseMenu = useCallback(() => {
    setAnchorEl(null);
  }, []);

  return (
    <Box component="header" role="banner" sx={{ position: "sticky", top: 0, zIndex: 1100 }}>
      {/* Barra principal - fundo escuro */}
      <AppBar
        position="static"
        elevation={0}
        sx={{
          bgcolor: "#0a0a0a",
          borderBottom: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        <Toolbar sx={{ gap: 1, minHeight: { xs: 56, md: 64 } }}>
          <Link href="/home" style={{ textDecoration: "none" }}>
            <MuiLink
              component="span"
              color="inherit"
              underline="none"
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1,
                mr: 2,
              }}
              aria-label="Ir para a página inicial"
            >
              <Typography
                variant="h6"
                component="span"
                sx={{
                  fontWeight: 700,
                  color: "#fff",
                  letterSpacing: "0.02em",
                }}
              >
                PORTAL
              </Typography>
              <Typography
                variant="h6"
                component="span"
                sx={{
                  fontWeight: 700,
                  color: "primary.main",
                  letterSpacing: "0.02em",
                }}
              >
                NOTÍCIAS
              </Typography>
            </MuiLink>
          </Link>
          <Box sx={{ flexGrow: 1 }} />
          {/* Páginas + Categorias - desktop */}
          <Box
            component="nav"
            aria-label="Navegação principal"
            sx={{
              display: { xs: "none", lg: "flex" },
              alignItems: "center",
              gap: 0.5,
            }}
          >
            {navItems.map(({ label, href }) => (
              <Link key={href} href={href}>
                <MuiLink
                  color="inherit"
                  underline="none"
                  component="span"
                  sx={{
                    px: 1.5,
                    py: 1,
                    fontSize: "0.8125rem",
                    color: pathname === href ? "#fff" : "grey.300",
                    fontWeight: pathname === href ? 600 : 400,
                    borderRadius: 1,
                    "&:hover": { color: "#fff", bgcolor: "rgba(255,255,255,0.06)" },
                  }}
                >
                  {label}
                </MuiLink>
              </Link>
            ))}
            <Box
              component="span"
              sx={{
                width: 1,
                height: 16,
                bgcolor: "grey.600",
                mx: 0.5,
                borderRadius: 1,
              }}
              aria-hidden
            />
            {categoriasNav.map(({ label, href, icon }) => (
              <Link key={href + label} href={href}>
                <MuiLink
                  color="inherit"
                  underline="none"
                  component="span"
                  sx={{
                    px: 1.5,
                    py: 1,
                    fontSize: "0.8125rem",
                    color: "grey.300",
                    borderRadius: 1,
                    "&:hover": { color: "#fff", bgcolor: "rgba(255,255,255,0.06)" },
                  }}
                >
                  {icon && label === "Ao vivo" ? (
                    <Box component="span" sx={{ display: "inline-flex", alignItems: "center", gap: 0.5 }}>
                      <LiveTvIcon sx={{ fontSize: 18 }} /> Ao vivo
                    </Box>
                  ) : (
                    label
                  )}
                </MuiLink>
              </Link>
            ))}
          </Box>
          <IconButton color="inherit" aria-label="Buscar" size="small" sx={{ ml: 1 }}>
            <SearchIcon />
          </IconButton>
          <IconButton color="inherit" aria-label="Conta" size="small" component={Link} href="/contatos">
            <PersonOutlineIcon />
          </IconButton>
          {/* Mobile menu */}
          <IconButton
            color="inherit"
            aria-label="Abrir menu"
            onClick={handleOpenMenu}
            sx={{ display: { lg: "none" }, ml: 0.5 }}
          >
            <MenuIcon />
          </IconButton>
        </Toolbar>
      </AppBar>

      {/* Barra secundária - fundo branco, tópicos em destaque */}
      <Box
        sx={{
          display: { xs: "none", md: "flex" },
          alignItems: "center",
          px: 2,
          py: 1,
          bgcolor: "background.paper",
          borderBottom: "1px solid",
          borderColor: "divider",
          gap: 2,
          flexWrap: "wrap",
        }}
      >
        {TOPICOS_DESTAQUE.map((topico) => (
          <Link key={topico} href={`/noticias?categoria=${encodeURIComponent(topico)}`}>
            <MuiLink
              component="span"
              underline="none"
              sx={{
                fontSize: "0.8125rem",
                fontWeight: 600,
                color: "text.secondary",
                "&:hover": { color: "primary.main" },
              }}
            >
              {topico.toUpperCase()}
            </MuiLink>
          </Link>
        ))}
      </Box>

      <Menu
        id="nav-menu"
        anchorEl={anchorEl}
        open={open}
        onClose={handleCloseMenu}
        MenuListProps={{ "aria-label": "Menu de navegação" }}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        transformOrigin={{ vertical: "top", horizontal: "right" }}
        sx={{ display: { lg: "none" } }}
      >
        {navItems.map(({ label, href }) => (
          <MenuItem
            key={href}
            onClick={handleCloseMenu}
            component={Link}
            href={href}
            selected={pathname === href}
          >
            {label}
          </MenuItem>
        ))}
        {categoriasNav.map(({ label, href }) => (
          <MenuItem key={href + label} onClick={handleCloseMenu} component={Link} href={href}>
            {label}
          </MenuItem>
        ))}
      </Menu>
    </Box>
  );
}
