import foto from '../imagem/sybil.png';

function Per(){
    let nome = 'Sybil'
    let idade= '?'
    let arma = 'Dream breaker'
    let jogo = 'Pseudoregalia'
    return(
        <div className = 'info'>
            <h1>{nome}</h1>
            <img src= {foto} alt='foto'></img>
                <h3>Idade</h3>
                <p>{idade}</p>
                <h3>arma</h3>
                <p>{arma}</p>
                <h3>Jogo</h3>
                <p>{jogo}</p>
        </div>
    );
}

export default Per;