function TabelaParcelas({parcelas}) {
    return(
        <div >
            <h2>Parcelamento</h2>

        {parcelas.map((item, index) => (
            <p key={index}>
                {item.vezes} x de R$ {item.valor}
            </p>
        ))}
        </div>
    );
}
export default TabelaParcelas;