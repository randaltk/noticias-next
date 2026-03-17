import type { Metadata } from "next";
import { Typography } from "@mui/material";
import Breadcrumbs from "@/components/Breadcrumbs";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contato | Portal de Notícias",
  description: "Entre em contato conosco",
};

export default function ContatosPage() {
  return (
    <>
      <Breadcrumbs
        items={[
          { label: "Home", href: "/home" },
          { label: "Contato" },
        ]}
      />
      <Typography component="h1" variant="h4" gutterBottom>
        Contato
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
        Envie sua mensagem, sugestão ou dúvida. Responderemos o mais breve possível.
      </Typography>
      <ContactForm />
    </>
  );
}
