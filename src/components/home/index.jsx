import React from "react";
import "./home.css";
import Logo from "../../assets/image/logo_OSG.png";
import Grupo1 from "../../assets/image/quimica.png";
import Grupo2 from "../../assets/image/economia.png";
import Grupo3 from "../../assets/image/algebra.png";
import Grupo4 from "../../assets/image/forense.png";
import Libras from "../../assets/image/libras.png";
import { useNavigate } from "react-router-dom";

export function Home() {
  const navigate = useNavigate();
  return (
    <div className="home-container">

      {/* HEADER */}
      <header className="home-header">
        <div className="header-left">
          <span className="menu" onClick={() => navigate("/Sidebar")}>☰ Online study group</span>
          <span className="title"></span>
        </div>

        <div className="header-center">
          <input type="text" placeholder="Pesquisar" />
        </div>

        <div className="header-right">
          <span className="icon" onClick={() => navigate("/Profile")}>👤 </span>
        </div>
      </header>

      {/* BANNER */}
      <section className="home-banner">
        <button className="arrow left">‹</button>

        <div className="banner-card">
          <h1>BOAS VINDAS À OSG</h1>
          <h3>Online Study Group</h3>
          <p>Sua Comunidade de Estudos à distância</p>

          <div className="banner-people">
            👥👥👥
          </div>
        </div>

        <button className="arrow right">›</button>
      </section>

      {/* GRUPOS */}
      <section className="groups-section">
        <h2>Seus Grupos</h2>

        <div className="group-item">
          <img src={Grupo1} alt="quimica" />
          <span onClick={() => navigate("/GrupoQuimica")}>Grupo de Química Orgânica</span>
        </div>

        <div className="group-item">
          <img src={Grupo2} alt="economia" />
          <span onClick={() => navigate("/GrupoEconomia")}>Grupo de Economia</span>
        </div>

        <div className="group-item">
          <img src={Grupo3} alt="algebra" />
          <span>Grupo de Álgebra</span>
        </div>

        <div className="group-item">
          <img src={Grupo4} alt="forense" />
          <span>Grupo de Química Forense</span>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="home-footer">
        <div>
          <h4>Ajuda</h4>
          <p>Central de ajuda</p>
          <p>Central de Segurança</p>
          <p>Seja Voluntário</p>
        </div>

        <div>
          <h4 onClick={() => navigate("/Comunidade")}>Comunidade</h4>
          <p>Diretrizes</p>
          <p>Direitos Autorais</p>
          <p>Código de conduta</p>
          <p onClick={() => navigate("/Game")}>GAME</p>
        </div>

        <div>
          <h4>Empresa</h4>
          <p>Blog</p>
          <p>Trabalhe conosco</p>
          <p>Anuncie</p>
        </div>
      </footer>

    </div>
  );
}