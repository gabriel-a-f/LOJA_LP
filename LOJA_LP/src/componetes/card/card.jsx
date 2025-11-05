import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import './card.css'

function BasicExample() {
  return (
    <Card style={{ width: '18rem' }}>
      <Card.Img className ='Imagem'  src="./Imagens/Img_loja.jpg" />
      <Card.Body>
        <Card.Title>Loja_LP</Card.Title>
        <Card.Text>
          Nova loja mais barata e com qualidade.
        </Card.Text>
        <Button variant="primary">Go somewhere</Button>
      </Card.Body>
    </Card>
  );
}

export default BasicExample;