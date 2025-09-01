function Formulario() {
  const [email, setEmail] = React.useState("");
  const [senha, setSenha] = React.useState("");
  function handleSubmit(e) {
    e.preventDefault();
    alert(`Dados enviados!\nEmail: ${email}\nSenha: ${senha}`);
  }
  return (
    <form onSubmit={handleSubmit}>
      <h2>Formulário de Login</h2>
      <input type="email" placeholder="Digite seu email" value={email} onChange={(e) => setEmail(e.target.value)} />
      <br /><br />
      <input type="password" placeholder="Digite sua senha" value={senha} onChange={(e) => setSenha(e.target.value)} />
      <br /><br />
      <button type="submit">Enviar</button>
    </form>
  );
}