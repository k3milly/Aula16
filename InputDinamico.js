function InputDinamico() {
  const [valor, setValor] = React.useState("");
  function handleChange(e) {
    setValor(e.target.value);
  }
  return (
    <div>
      <h2>Digite seu nome:</h2>
      <input type="text" value={valor} onChange={handleChange} />
      <p>Você digitou: {valor}</p>
    </div>
  );
}