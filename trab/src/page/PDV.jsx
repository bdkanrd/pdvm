import "../page/PDV.css"
import { useState } from "react";
import EntradaDados from "../Components/EntradaDados";
import SeletorPerfil from "../Components/SeletorPerfil";
import BotaoAcao from "../Components/BotaoAcao";
import ExibicaoResultado from "../Components/ExibicaoResultado";
import TabelaParcelas from "../Components/TabelaParcelas";

function App() {
  const [valor, setValor] = useState("");
  const [perfil, setPerfil] = useState("Comum");
  const [valorFinal, setValorFinal] = useState(null);
  const [mensagem, setMensagem] = useState("");
  const [parcelas, setParcelas] = useState([]);

  function calcular() {
    let desconto = 0;

    switch (perfil) {
      case "VIP":
        desconto = 20;
        break;

      case "Funcionario":
        desconto = 30;
        break;

      case "Parceiro":
        desconto = 15;
        break;

      case "Comum":
        desconto = 0.5;
        break;

      default:
        desconto = 0;
    }

    const total = valor - (valor * desconto) / 100;

    setValorFinal(total);

    if (desconto >= 30) {
      setMensagem("Desconto máximo aplicado!");
    } else if (desconto >= 20) {
      setMensagem("Cliente especial recebeu ótimo desconto!");
    } else if (desconto >= 10) {
      setMensagem("Desconto intermediário aplicado!");
    } else {
      setMensagem("Desconto básico aplicado!");
    }

    let listaParcelas = [];

    for (let i = 1; i <= 6; i++) {
      listaParcelas.push({
        vezes: i,
        valor: (total / i).toFixed(2),
      });
    }

    setParcelas(listaParcelas);
  }

  return (
    <div className="container">

      <div className="card">
      <h1>PDV Digital</h1>
      <br></br>

      <EntradaDados valor={valor} setValor={setValor} />

      <SeletorPerfil perfil={perfil} setPerfil={setPerfil} />

      <BotaoAcao calcular={calcular} />

      <ExibicaoResultado
        valorFinal={valorFinal}
        mensagem={mensagem}
      />

      <TabelaParcelas parcelas={parcelas} />

      </div>
    </div>
  );
}

export default App;