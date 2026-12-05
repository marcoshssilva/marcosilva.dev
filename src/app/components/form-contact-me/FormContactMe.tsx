"use client";
import React, { FormEvent } from "react";
import { Alert, Box, Button, TextField, Typography } from "@mui/material";
import SendIcon from "@mui/icons-material/Send";

import { sendContactMeGetFormDataAction } from "@/app/actions/sendContactMeGetFormDataAction";
import type { ContactFormEventDetail } from "@/app/types";

const emailRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/;

const retroTextFieldSx = {
  "& .MuiFilledInput-root": {
    backgroundColor: "#0b0e17",
    border: "2px solid #262c3d",
    borderRadius: "4px",
    fontFamily: "monospace",
    color: "#f4f5f8",
    transition: "border-color 0.2s ease, box-shadow 0.2s ease",
    "&:hover": {
      backgroundColor: "#0e121d",
      borderColor: "#AA954F",
    },
    "&.Mui-focused": {
      backgroundColor: "#0b0e17",
      borderColor: "#00e1ff",
      boxShadow: "0 0 10px rgba(0, 225, 255, 0.22)",
    },
    "&.Mui-error": {
      borderColor: "#eb445a",
      boxShadow: "0 0 8px rgba(235, 68, 90, 0.25)",
    },
    "&::before, &::after": {
      display: "none",
    },
  },
  "& .MuiInputLabel-root": {
    fontFamily: "monospace",
    color: "#92949c",
    fontSize: "0.85rem",
    letterSpacing: "0.04em",
    "&.Mui-focused": {
      color: "#ffc409",
    },
    "&.Mui-error": {
      color: "#eb445a",
    },
  },
  "& .MuiFilledInput-input": {
    fontFamily: "monospace",
    fontSize: "0.88rem",
  },
};

function emitFormSync(detail: ContactFormEventDetail) {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent<ContactFormEventDetail>("contact-form-sync", { detail }));
  }
}

export default function FormContactMe() {
  const [nome, setNome] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [mensagem, setMensagem] = React.useState("");
  const [nomeError, setNomeError] = React.useState(false);
  const [emailError, setEmailError] = React.useState(false);
  const [mensagemError, setMensagemError] = React.useState(false);
  const [showAlert, setShowAlert] = React.useState(false);
  const [submitError, setSubmitError] = React.useState(false);
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const submitting = React.useRef(false);

  function handleCloseAlert() {
    setShowAlert(false);
    emitFormSync({
      nome,
      email,
      mensagem,
      hasError: nomeError || emailError || mensagemError,
      isSuccess: false,
    });
  }

  function validateFieldNome(value: string) {
    const currentNome = value.trimStart();
    setNome(currentNome);
    const condition = currentNome.trim().length < 3;
    setNomeError(condition);
    emitFormSync({
      nome: currentNome,
      email,
      mensagem,
      hasError: condition || emailError || mensagemError,
      isSuccess: showAlert,
    });
  }

  function validateFieldEmail(value: string) {
    const currentEmail = value.trimStart();
    setEmail(currentEmail);
    const condition = !emailRegex.test(currentEmail.trim());
    setEmailError(condition);
    emitFormSync({
      nome,
      email: currentEmail,
      mensagem,
      hasError: nomeError || condition || mensagemError,
      isSuccess: showAlert,
    });
  }

  function validateFieldMensagem(value: string) {
    const currentMensagem = value.trimStart();
    setMensagem(currentMensagem);
    const condition = currentMensagem.trim().length < 2;
    setMensagemError(condition);
    emitFormSync({
      nome,
      email,
      mensagem: currentMensagem,
      hasError: nomeError || emailError || condition,
      isSuccess: showAlert,
    });
  }

  async function onSubmitContactMe(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting.current) return;

    const contato = { nome: nome.trim(), email: email.trim(), mensagem: mensagem.trim() };
    const invalidName = contato.nome.length < 3;
    const invalidEmail = !emailRegex.test(contato.email);
    const invalidMessage = contato.mensagem.length < 2;
    const invalidForm = invalidName || invalidEmail || invalidMessage;
    setNomeError(invalidName);
    setEmailError(invalidEmail);
    setMensagemError(invalidMessage);
    setShowAlert(false);
    setSubmitError(false);
    emitFormSync({ ...contato, hasError: invalidForm, isSuccess: false });
    if (invalidForm) return;

    submitting.current = true;
    setIsSubmitting(true);
    try {
      await sendContactMeGetFormDataAction(contato.nome, contato.email, contato.mensagem);
      setShowAlert(true);
      emitFormSync({ ...contato, hasError: false, isSuccess: true });
    } catch {
      setSubmitError(true);
    } finally {
      submitting.current = false;
      setIsSubmitting(false);
    }
  }

  return (
    <form
      noValidate
      className="col-span-1 m-0 flex w-full min-w-0 flex-col gap-5"
      autoComplete="off"
      onSubmit={onSubmitContactMe}
    >
      <Box>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2.5 }}>
          Gostaria de entrar em contato comigo?
        </Typography>

        <Box className={"grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4"}>
          <TextField
            id="nome"
            label="Seu Nome"
            onChange={(e) => validateFieldNome(e.target.value)}
            required
            variant="filled"
            type="text"
            fullWidth
            value={nome}
            error={nomeError}
            sx={retroTextFieldSx}
          />
          <TextField
            id="email"
            label="Seu Email"
            onChange={(e) => validateFieldEmail(e.target.value)}
            required
            variant="filled"
            type="email"
            value={email}
            error={emailError}
            fullWidth
            sx={retroTextFieldSx}
          />
        </Box>

        <Box className={"grid grid-cols-1 gap-2 mb-2"}>
          <TextField
            id="mensagem"
            label="Mensagem"
            onChange={(e) => validateFieldMensagem(e.target.value)}
            required
            multiline
            rows={8}
            variant="filled"
            value={mensagem}
            error={mensagemError}
            sx={retroTextFieldSx}
          />
        </Box>

        {showAlert && (
          <Box className={"mt-3"}>
            <Alert
              severity="success"
              onClose={handleCloseAlert}
              sx={{
                backgroundColor: "#0b0e17",
                color: "#2dd36f",
                border: "2px solid #2dd36f",
                fontFamily: "monospace",
                "& .MuiAlert-icon": { color: "#2dd36f" },
              }}
            >
              Muito obrigado pela sua mensagem.
              <br />
              Entraremos em contato.
            </Alert>
          </Box>
        )}
        {submitError && (
          <Alert severity="error" sx={{ mt: 3 }}>
            Não foi possível enviar a mensagem. Tente novamente.
          </Alert>
        )}
      </Box>

      <Box sx={{ display: "flex" }}>
        <Button
          startIcon={<SendIcon />}
          variant="contained"
          type="submit"
          disabled={isSubmitting}
          sx={{
            ml: "auto",
            backgroundColor: "#1e2436",
            color: "#ffc409",
            border: "2px solid #AA954F",
            borderRadius: "4px",
            fontFamily: "monospace",
            fontWeight: 700,
            fontSize: "0.78rem",
            letterSpacing: "0.06em",
            px: 2.5,
            py: 1,
            boxShadow: "none",
            "&:hover": {
              backgroundColor: "#283048",
              borderColor: "#00e1ff",
              color: "#00e1ff",
              boxShadow: "0 0 12px rgba(0, 225, 255, 0.3)",
            },
          }}
        >
          {isSubmitting ? "Enviando..." : "Envie-me uma mensagem"}
        </Button>
      </Box>
    </form>
  );
}
