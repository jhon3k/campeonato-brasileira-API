import express from "express";
import Tabela2024 from "./Tabela.js";

import { modeloDeAtualizacaoTime, modeloDoTime } from './validacao.js';

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).send(Tabela2024);
});

app.get("/:sigla", (req, res) => {
  const siglaInformada = req.params.sigla.toUpperCase();
  const time = Tabela2024.find((infoTime) => infoTime.sigla === siglaInformada);

  if (!time) {
    return res
      .status(404)
      .send(
        "Não existe na série A do Brasileirão um time com a sigla informada!"
      );
  }

  res.status(200).send(time);
});

app.put("/:sigla", (req, res) => {
  const siglaInformada = req.params.sigla.toUpperCase();
  const timeSelecionado = Tabela2024.find((t) => t.sigla === siglaInformada);

  if (!timeSelecionado) {
    res.status(404).send({
      erro: "Não existe na série A do Brasileirão um time com a sigla informada!",
    });
    return;
  }

  const { error } = modeloDeAtualizacaoTime.validate(req.body);
  if (error) {
    res.status(400).send(error);
    return;
  }

  const campos = Object.keys(req.body || {});
  for (let campo of campos) {
    timeSelecionado[campo] = req.body[campo];
  }

  res.status(200).send(timeSelecionado);
});

app.post("/", (req, res) => {
  const novoTime = req.body;

  const {error} = modeloDoTime.validate(novoTime)
  if (error) {
    res.status(400).send(error);
    return;
  }
  
  Tabela2024.push(novoTime);
  res.status(201).send(novoTime);
});

app.delete("/:sigla", (req, res) => {
  const siglaInformada = req.params.sigla.toUpperCase();
  const indiceTimeSelecionado = Tabela2024.findIndex(
    (t) => t.sigla === siglaInformada
  );

  if (indiceTimeSelecionado === -1) {
    res.status(404).send({ erro: "Time não encontrado" });
    return;
  }

  const timeRemovido = Tabela2024.splice(indiceTimeSelecionado, 1);
  res.status(200).send(timeRemovido);
});

app.listen(3000, () => console.log("Servidor rodando na porta 3000!"));
