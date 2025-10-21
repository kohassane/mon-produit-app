import { Card } from 'react-bootstrap';
import Name from './Name.jsx';
import Price from './Price.jsx';
import Description from './Description.jsx';
import Image from './Image.jsx';

const firstName = "Hassane";

function App() {
  return (
    <div className="app-container">
      <div className="product-card-wrapper">
        <Card className="product-card">
          <Image />
          <Card.Body>
            <Name />
            <Price />
            <Description />
          </Card.Body>
        </Card>

        <div className="greeting-section">
          <h3 className="greeting-text">
            {firstName ? `Hello, ${firstName}!` : "Hello, there!"}
          </h3>
          {firstName && (
            <div className="user-avatar">
              <img
                src="https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=400"
                alt="User avatar"
                className="avatar-image"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
