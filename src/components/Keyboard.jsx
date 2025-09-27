import Keycap from "./Keycap";
import "./keyboard.css";

export default function Keyboard({ onHandleKeycap }) {
  const row1 = ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"];
  const row2 = ["A", "S", "D", "F", "G", "H", "J", "K", "L"];
  const row3 = ["Z", "X", "C", "V", "B", "N", "M"];
  const row4 = " ";

  return (
    <>
      <section className="keyboard">
        <div className="row">
          {row1.map((letter) => (
            <Keycap key={letter} value={letter} onClick={onHandleKeycap} />
          ))}
        </div>

        <div className="row">
          {row2.map((letter) => (
            <Keycap key={letter} value={letter} onClick={onHandleKeycap} />
          ))}
        </div>

        <div className="row">
          {row3.map((letter) => (
            <Keycap key={letter} value={letter} onClick={onHandleKeycap} />
          ))}
        </div>

        <div className="row">
          <Keycap className="space" value=" " onClick={onHandleKeycap}>
            ______
          </Keycap>
        </div>
      </section>
    </>
  );
}
