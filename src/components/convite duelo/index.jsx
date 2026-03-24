import React from "react";
import "./convite_duelo.css";
import Libras from "../../assets/image/libras.png"
import { useNavigate } from "react-router-dom";

export function ConviteDuelo() {
  const navigate = useNavigate()
  const amigos = [
  { name: "Makauli", img: "https://i.pravatar.cc/40?img=1" },
  { name: "Caiox", img: "https://i.pravatar.cc/40?img=2" },
  { name: "Natalie", img: "https://i.pravatar.cc/40?img=3" },
  { name: "McLove", img: "https://i.pravatar.cc/40?img=4" },
  { name: "Mc Pozinho", img: "https://i.pravatar.cc/40?img=5" },
  { name: "Reboco", img: "https://i.pravatar.cc/40?img=6" },
  ];

  return (
    <div className="duelo-container">

      <div className="duelo-card">

        {/* LADO ESQUERDO */}
        <aside className="duelo-amigos">
          <span className="voltar">←Voltar</span>

          <ul>
            {amigos.map((friend, index) => (
          <div className="friend" key={index}>
            <img src={friend.img} alt={friend.name} />
            <span onClick={() => navigate("/DueloAmigo")}>{friend.name}</span>
          </div>
        ))}
          </ul>

          <img src={Libras} alt="accessibility" className="accessibility" />
        </aside>

        {/* DIVISOR */}
        <div className="divisor" />

        {/* LADO DIREITO */}
        <section className="duelo-info">
          <h2>
            Chame seus<br />
            Amigos<br />
            para Duelar!
          </h2>

          <div className="espadas">⚔️</div>
        </section>

      </div>

    </div>
  );
}
