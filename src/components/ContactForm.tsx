"use client";

import { useState } from "react";
import {
  Box,
  Button,
  TextField,
  Alert,
  InputAdornment,
  Tooltip,
} from "@mui/material";
import EmailIcon from "@mui/icons-material/Email";
import PersonIcon from "@mui/icons-material/Person";
import MessageIcon from "@mui/icons-material/Message";

type FormState = {
  nome: string;
  email: string;
  mensagem: string;
};

const initialValues: FormState = {
  nome: "",
  email: "",
  mensagem: "",
};

export default function ContactForm() {
  const [values, setValues] = useState<FormState>(initialValues);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>(
    {}
  );
  const [success, setSuccess] = useState(false);
  const [touched, setTouched] = useState<Partial<Record<keyof FormState, boolean>>>({});

  const validate = (field: keyof FormState, value: string): string => {
    switch (field) {
      case "nome":
        return value.trim().length < 2
          ? "Nome deve ter pelo menos 2 caracteres"
          : "";
      case "email":
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return !emailRegex.test(value) ? "E-mail inválido" : "";
      case "mensagem":
        return value.trim().length < 10
          ? "Mensagem deve ter pelo menos 10 caracteres"
          : "";
      default:
        return "";
    }
  };

  const handleChange = (field: keyof FormState) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const value = e.target.value;
    setValues((prev) => ({ ...prev, [field]: value }));
    if (touched[field]) {
      setErrors((prev) => ({ ...prev, [field]: validate(field, value) }));
    }
  };

  const handleBlur = (field: keyof FormState) => () => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors((prev) => ({ ...prev, [field]: validate(field, values[field]) }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const allTouched = { nome: true, email: true, mensagem: true };
    setTouched(allTouched);
    const newErrors: Partial<Record<keyof FormState, string>> = {};
    (Object.keys(values) as (keyof FormState)[]).forEach((key) => {
      const msg = validate(key, values[key]);
      if (msg) newErrors[key] = msg;
    });
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;
    setSuccess(true);
    setValues(initialValues);
    setTouched({});
    setErrors({});
  };

  if (success) {
    return (
      <Alert
        severity="success"
        role="alert"
        aria-live="polite"
        onClose={() => setSuccess(false)}
        sx={{ maxWidth: 560 }}
      >
        Mensagem enviada com sucesso! Entraremos em contato em breve.
      </Alert>
    );
  }

  return (
    <Box
      component="form"
      onSubmit={handleSubmit}
      noValidate
      sx={{ maxWidth: 560, "& .MuiTextField-root": { mb: 2 } }}
      aria-label="Formulário de contato"
    >
      <TextField
        fullWidth
        label="Nome"
        name="nome"
        value={values.nome}
        onChange={handleChange("nome")}
        onBlur={handleBlur("nome")}
        error={Boolean(errors.nome)}
        helperText={errors.nome}
        required
        aria-required="true"
        aria-invalid={Boolean(errors.nome)}
        aria-describedby={errors.nome ? "nome-error" : undefined}
        inputProps={{ "aria-label": "Seu nome completo" }}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <PersonIcon aria-hidden />
            </InputAdornment>
          ),
        }}
      />
      <Tooltip title="Informe um e-mail válido para respondermos">
        <Box component="span" sx={{ display: "block" }}>
          <TextField
            fullWidth
            label="E-mail"
            name="email"
            type="email"
            value={values.email}
            onChange={handleChange("email")}
            onBlur={handleBlur("email")}
            error={Boolean(errors.email)}
            helperText={errors.email}
            required
            aria-required="true"
            aria-invalid={Boolean(errors.email)}
            inputProps={{ "aria-label": "Seu e-mail" }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <EmailIcon aria-hidden />
                </InputAdornment>
              ),
            }}
          />
        </Box>
      </Tooltip>
      <TextField
        fullWidth
        label="Mensagem"
        name="mensagem"
        value={values.mensagem}
        onChange={handleChange("mensagem")}
        onBlur={handleBlur("mensagem")}
        error={Boolean(errors.mensagem)}
        helperText={errors.mensagem}
        required
        multiline
        rows={4}
        aria-required="true"
        aria-invalid={Boolean(errors.mensagem)}
        inputProps={{ "aria-label": "Sua mensagem" }}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start" sx={{ alignSelf: "flex-start", mt: 1.5 }}>
              <MessageIcon aria-hidden />
            </InputAdornment>
          ),
        }}
      />
      <Button type="submit" variant="contained" size="large">
        Enviar mensagem
      </Button>
    </Box>
  );
}
