import React from 'react';

function Saudacao(props) {
    return(
        <div style={
            {
                border: '1px solid #g46cff',
                borderRadius: '8px',
                padding: '20px',
                margin: '10px',
                backgroundColor: '#242424',
                color: 'white'
            }
        }>
            <img
            src={props.foto}
            alt={props.nome}
            style={{ width: '100px',
                 height: '100px', 
                 borderRadius: '50%',
                marginBottom: '10px',
                objectFit: 'cover'
            }}/>
            <h2>Olá, {props.nome}!</h2>
            <p>Bem-vindo À nossa aula de react</p>
            {/* <button onClick={() => alert('Clicou no ${props.nome}')}>
                Ver Perfil
            </button> */}
        </div>

    )
}

export default Saudacao;
    
0