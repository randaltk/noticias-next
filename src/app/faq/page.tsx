import type { Metadata } from "next";
import {
  Typography,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Box,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "FAQ | Portal de Notícias",
  description: "Perguntas frequentes sobre o portal",
};

const faqItems = [
  {
    id: "como-assinar",
    pergunta: "Como assino o portal de notícias?",
    resposta:
      "Você pode se cadastrar pela página de contato informando seu e-mail. Nossa equipe entrará em contato com as opções de assinatura.",
  },
  {
    id: "frequencia",
    pergunta: "Com que frequência são publicadas novas notícias?",
    resposta:
      "Publicamos diariamente, com destaque para as manhãs e atualizações ao longo do dia quando há notícias de última hora.",
  },
  {
    id: "categorias",
    pergunta: "Quais categorias de notícias são cobertas?",
    resposta:
      "Cobrimos tecnologia, desenvolvimento web, negócios e tendências do mercado. Novas categorias podem ser adicionadas conforme a demanda.",
  },
  {
    id: "contato",
    pergunta: "Como entro em contato com a redação?",
    resposta:
      "Use o formulário na página Contato. Para parcerias e imprensa, indique no assunto da mensagem.",
  },
];

export default function FAQPage() {
  return (
    <>
      <Breadcrumbs
        items={[
          { label: "Home", href: "/home" },
          { label: "FAQ" },
        ]}
      />
      <Typography component="h1" variant="h4" gutterBottom>
        Perguntas frequentes
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
        Tire suas dúvidas sobre o portal.
      </Typography>
      <Box component="section" aria-label="Perguntas frequentes">
        {faqItems.map((item) => (
          <Accordion
            key={item.id}
            defaultExpanded={item.id === "como-assinar"}
            sx={{ "&:before": { display: "none" } }}
          >
            <AccordionSummary
              expandIcon={<ExpandMoreIcon aria-hidden />}
              aria-controls={`${item.id}-content`}
              id={`${item.id}-header`}
            >
              <Typography component="h2" variant="subtitle1" fontWeight={600}>
                {item.pergunta}
              </Typography>
            </AccordionSummary>
            <AccordionDetails
              id={`${item.id}-content`}
              role="region"
              aria-labelledby={`${item.id}-header`}
            >
              <Typography variant="body2" color="text.secondary">
                {item.resposta}
              </Typography>
            </AccordionDetails>
          </Accordion>
        ))}
      </Box>
    </>
  );
}
