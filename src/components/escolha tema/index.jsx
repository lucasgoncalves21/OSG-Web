import React from "react";
import "./escolha_tema.css";
import { useNavigate } from "react-router-dom";

export function EscolhaTema() {
  const navigate = useNavigate();
  return (
    <div className="tema-container">

      {/* HEADER */}
      <div className="tema-header">
        <button className="voltar">← Voltar</button>
        <h1>Escolha o tema</h1>
      </div>

      {/* OPÇÕES */}
      <div className="tema-opcoes">

        <div className="tema-card exatas">
          <span>Exatas</span>
        </div>

        <div className="tema-card humanas">
          <span onClick={() => navigate("/DueloAmigo")}>Humanas</span>
        </div>

        <div className="tema-card extras">
          <span>🎓 Extras</span>
        </div>

      </div>

    </div>
  );
}