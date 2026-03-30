import Saudacao from "./Saudacao";

function App() {
  return (
    <div style={{
      display: 'flex', flexWrap: 'wrap'
    }}>
      <h1>Minha Turma de React</h1>
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'center',
        gap: '20px',
        alignItems: 'stretch'
      }}>
      
      <Saudacao
        nome="Ana"
        foto="https://static.wikia.nocookie.net/everafterhigh/images/a/a3/Profile_art_-_Raven_Queen.jpg/revision/latest?cb=20151104021929&path-prefix=pt" />
      <Saudacao
      nome="Amanda"
      foto="https://everafterhigh.fandom.com/pt-br/wiki/C.A._Cupid" />
      <Saudacao 
      nome="Micaella" 
      foto="https://i5.walmartimages.com/seo/Ever-After-High-Lizzie-Hearts-Doll-Queens-Daughter-Netflix-Mattel_5c12839f-7b6e-4073-a4e1-1bbefa01519a.fbc56c84801945bf8694131416fc5997.jpeg" />
      <Saudacao 
      nome="Ana Lu" 
      foto="https://static.wikia.nocookie.net/ever-after-high-oficialpt-br/images/5/55/Profile_art_-_Ashlynn_Ella.jpg/revision/latest/scale-to-width-down/496?cb=20150901213528&path-prefix=pt" />
      
     
    </div>
    </div>
  )
}export default App