function SeletorPerfil({  setPerfil }) {
    return (
        <div>
            <label>Perfil do Cliente:</label>

            <select onChange={(e) => setPerfil(e.target.value)}
            >
                <option value = ""> Escolha... </option>
                <option value = "VIP"> VIP </option>
                <option value = "Funcionario"> Funcionário </option>
                <option value = "Parceiro"> Parceiro </option>
                <option value = "Comum"> Comum </option>
            </select>

        </div>
    );
}

export default SeletorPerfil;