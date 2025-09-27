import { useState } from "react";
import Keyboard from "./components/Keyboard";
import TextArea from "./components/TextArea";
import "./App.css";

function App() {
  const [text, setText] = useState("");

  const handleKeycap = (letter) => {
    setText(text + letter);
  };

  return (
    <>
      <div className="app">
        <TextArea
          text={text} setText={setText}
        />

        <Keyboard onHandleKeycap={handleKeycap} />
      </div>
    </>
  );
}

export default App;
