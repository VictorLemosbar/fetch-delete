export default function App() {
  const deleteUser = async () => {
    try{
      const response = await fetch("http//localhost:3000/users",
        {
          method: "DELETE" //Metodo DELETE remove o registro
        })
        if (response.status !==404) {
          console.log("Usuario removido com sucesso!!")
        } else {
          console.log("ID de usuario inexistente!!!")
        }
  }catch(error) {
    console.log("Não foi possivel deletar")
  }
  }
  
  return (
    <button onClick={deleteUser}>Aqui</button>
  )
}