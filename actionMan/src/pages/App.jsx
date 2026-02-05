import React from "react";
import Container from "../components/layouts/Container";
import Header from "../components/layouts/Header";
import HipHopKids from "./HipHopKids";


const App = () => {
  return (
    <div>
      <Container>
        {/* <Header /> */}

        {/* <main className="py-8">
          <Container>
            <h2 className="text-3xl font-bold mb-4">Welcome</h2>
            <p className="text-lg">
              This is the main content of my app. It adapts to different screen
              sizes.
            </p>
          </Container>
        </main> */}
        <HipHopKids />

      </Container>
    </div>
  );
};

export default App;
