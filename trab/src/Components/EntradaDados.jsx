function EntradaDados({ valor, setValor }) {
    return (
        <div>
            <label>Valor do Produto:</label>

            <input
            type="number"
            value={valor}
            onChange={(e) => setValor(Number(e.target.value))}
            placeholder="Digite o valor"
            
            />
        </div>
    )
}

export default EntradaDados;