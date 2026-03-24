import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import { Abertura } from "./components/abertura";
import { Cadastro } from "./components/cadastro";
import { Comunidade } from "./components/comunidade";
import { ConviteDuelo } from "./components/convite duelo";
import { DueloAmigo } from "./components/duelo amigos";
import { EscolhaTema } from "./components/escolha tema";
import { Game } from "./components/game";
import { GrupoEconomia } from "./components/grupo economia";
import { GrupoQuimica } from "./components/grupo quimica";
import { Home } from "./components/home";
import { Login } from "./components/login";
import { Treino } from "./components/treino";
import Sidebar from "./components/sidebar";
import Profile from "./components/profile";
import Mensagem from "./components/mensagem";
import Ranking from "./components/ranking";
import MateriasExatas from "./components/materia_exatas";
import MateriaHumanas from "./components/materia_humanas";
import Extras from "./components/materia_extras";
import RankingUser from "./components/rankingUser";
import FiltroMatematica from "./components/filtroMatematica";
import FiltroQuimica from "./components/filtroQuimica";
import FiltroAstronomia from "./components/filtroAstronomia";
import FiltroInformatica from "./components/filtroInformatica";
import FiltroHistoria from "./components/filtroHistoria";
import FiltroFilosofia from "./components/filtroFilosofia";
import FiltroSociologia from "./components/filtroSociologia";
import FiltroAntropologia from "./components/filtroAntropologia";

export default function App() {
  return (
    <div className="container-app">
     <Router>
      <Routes>
        <Route path="/" element={<Abertura />} />
        <Route path="/Login" element={<Login />} />
        <Route path="/Cadastro" element={<Cadastro />} />
        <Route path="/Home" element={<Home />} />
        <Route path="/GrupoQuimica" element={<GrupoQuimica />} />
        <Route path="/GrupoEconomia" element={<GrupoEconomia />} />
        <Route path="/Game" element={<Game />} />
        <Route path="/Comunidade" element={<Comunidade />} />
        <Route path="/EscolhaTema" element={<EscolhaTema />} />
        <Route path="/ConviteDuelo" element={<ConviteDuelo />} />
        <Route path="/DueloAmigo" element={<DueloAmigo />} />
        <Route path="/Treino" element={<Treino />} />
        <Route path="/Sidebar" element={<Sidebar />} />
        <Route path="/Profile" element={<Profile />} />
        <Route path="/Mensagem" element={<Mensagem />} />
        <Route path="/Ranking" element={<Ranking />} />
        <Route path="/RankingUser" element={<RankingUser />} />
        <Route path="/MateriasExatas" element={<MateriasExatas />} />
        <Route path="/MateriaHumanas" element={<MateriaHumanas />} />
        <Route path="/Extras" element={<Extras />} />
        <Route path="/FiltroMatematica" element={<FiltroMatematica />} />
        <Route path="/FiltroQuimica" element={<FiltroQuimica />} />
        <Route path="/FiltroAstronomia" element={<FiltroAstronomia />} />
        <Route path="/FiltroInformatica" element={<FiltroInformatica />} />
        <Route path="/FiltroHistoria" element={<FiltroHistoria />} />
        <Route path="/FiltroFilosofia" element={<FiltroFilosofia />} />
        <Route path="/FiltroSociologia" element={<FiltroSociologia />} />
        <Route path="/FiltroAntropologia" element={<FiltroAntropologia />} />
      </Routes>
    </Router>
    </div>
  );
}
