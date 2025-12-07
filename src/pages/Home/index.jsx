import "./style.css";
import Trash from "../../assets/trash.svg";

function Home() {
  const users = [
    {
      id: "123456",
      name: "Rodrigo",
      age: "40",
      email: "bari@gmail.com",
    },
    {
      id: "1234567",
      name: "Eliana",
      age: "38",
      email: "eli@gmail.com",
    },
    {
      id: "12345678",
      name: "Roberto",
      age: "43",
      email: "beto@gmail.com",
    },
  ];

  return (
    <div className="conteiner">
      <form>
        <h1>Cadastro de Usuários</h1>
        <input placeholder="Nome" name="nome" type="text" />
        <input placeholder="Idade" name="idade" type="number" />
        <input placeholder="Email" name="email" type="email" />
        <button type="button">Cadastrar</button>
      </form>

      {users.map((user) => (
        <div className="card">
          <div>
            <p>Nome: <span>{user.name}</span></p>
            <p>Idade: <span>{user.age}</span></p>
            <p>Email: <span>{user.email}</span></p>
          </div>
          <button>
            <img src={Trash} />
          </button>
        </div>
      ))}
    </div>
  );
}

export default Home;
