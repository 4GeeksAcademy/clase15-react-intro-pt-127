import React from "react";
import ReactDOM from "react-dom/client";

//Bootstrap
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap";

// index.css'
import "../styles/index.css";

// components

import { createRoot } from "react-dom/client";
import UserCard from "./components/UserCard";

const root = createRoot(document.getElementById("root"));
let n = 1;
const usuarios = [{ nombre: `Estudiante ${n}`, edad: n, profesion: "n/a" }];

let number = 0;
setInterval(() => {
  number++;
}, 1000);

setInterval(() => {
  n++;
  usuarios.push({
    nombre: `Estudiante ${n}`,
    edad: n,
    profesion: "n/a",
  });

  root.render(
    <>
      {usuarios.map((user, idx) => (
        <UserCard
          key={idx}
          nombre={user.nombre}
          edad={user.edad}
          profesion={user.profesion}
        />
      ))}
    </>
  );
}, 3000);


