import { useEffect, useState } from "react";

function App() {
  const [mensagem, setMensagem] = useState("Carregando...");

  useEffect(() => {
    fetch("http://localhost:8000/api/teste")
      .then((res) => res.json())
      .then((data) => setMensagem(data.mensagem))
      .catch(() => setMensagem("Erro ao conectar ao backend"));
  }, []);

  return <h1>{mensagem}</h1>;
}

export default App;