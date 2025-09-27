import "./textArea.css";

export default function TextArea({ text, setText }) {
  return (
    <section className="section-text-area">
      <textarea className="text-area"
        id="text-area"
        name="text-area"
        placeholder="Escribe aquí o usa el teclado virtual..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      >
      </textarea>
    </section>
  );
}
