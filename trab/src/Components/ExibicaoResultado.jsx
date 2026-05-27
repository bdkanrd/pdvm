function ExibicaoResultado({valorFinal, mensagem}){
    return(
        <div >
            <h2>Resultado</h2>

            {valorFinal !== null &&(
                <>
                <p>Valor Final: R$ {valorFinal.toFixed(2)}</p>
                <p>{mensagem}</p>
                </>
            )}
        </div>
    );
}
export default ExibicaoResultado;