import "./App.css";

import Header from "./components/Header";
import Footer from "./components/Footer";
import Card from "./components/Card";
import Button from "./components/Button";
import Form from "./components/Form";

function App() {
  return (
    <div>

      <Header />

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          flexWrap: "wrap",
          marginTop: "20px"
        }}
      >
        <Card
          title="React"
          description="React is a JavaScript library for building user interfaces."
        />

        <Card
          title="HTML"
          description="HTML is used to create the structure of web pages."
        />

        <Card
          title="CSS"
          description="CSS is used to style web pages beautifully."
        />
      </div>

      <div style={{ textAlign: "center", marginTop: "20px" }}>
        <Button text="Click Me" />
      </div>

      <Form />

      <Footer />

    </div>
  );
}

export default App;