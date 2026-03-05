//INICIO: crear un servidor web usando Vanilla Node
/*
const httpModule = require("http");
const miservidor = httpModule.createServer((req, res) => {
  res.end("Gracias por llamarme. Soy el servidor y estoy muy contento.");
});

miservidor.listen(3000, () => {
  console.log(
    "Oye, soy yo, el servidor y te estoy escuchandooo por el puerto 3000"
  );
});
*/
//FIN: crear un servidor web usando Vanilla Node

//----------------------------------------------------------------------------

//INICIO: crear un servidor web usando el framework Express
/*
const frameworkExpress = require("express");
const servidor = frameworkExpress();
const port = 3000;
servidor.listen(port, () =>
  console.log(`Genial soy el servidor creado con Express y escucho por el puerto ${port}`
  )
);
*/
//FIN: crear un servidor web usando el framework Express

//----------------------------------------------------------------------------

const express = require("express");
const app = express();
const puerto = 1313;

app.listen(puerto, () =>
  console.log(`que bien el servidor funciona en el puerto ${puerto}`)
);

app.set("view engine", "ejs");
app.set("views", __dirname + "/vistas");

app.use(express.static(__dirname + "/public")); //resuelve las peticiones get: raiz + /servicios + /servicios/gema.html

app.get("/", (req, res) => res.render("index", { miamigo: "DEMBA" }));

app.get("/mitfno.html", (req, res) =>
  res.render("repaso", { miTelefono: "<strong>652983348</strong>" })
);

app.get("/servicios/ortega", () =>
  console.log("soy la ruta /servicios/ortega")
); //resuelve la peticion: /servicios/ortega

app.get("/servicios/resano", (res, req) => {
  req.send("soy la ruta /servicios/resano");
}); //resuelve la peticiion: /servicios/resano

app.use((req, res, next) => {
  res.status(400).sendFile(__dirname + "/public/404.html");
});
