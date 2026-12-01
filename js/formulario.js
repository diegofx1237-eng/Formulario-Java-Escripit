function cadastrar(){

let nome = document.getElementById("nome").value
let sobrenome = document.getElementById("sobrenome").value
let email = document.getElementById("email").value
let senha = document.getElementById("senha").value
let data = document.getElementById("data").value
let telefone = document.getElementById("telefone").value
let estado = document.getElementById("estado").value
let obs = document.getElementsByName("obs")[0].value
let turno = document.querySelector('[name="turno"]:checked')?.value
let interesses = [...document.querySelectorAll('[name="interesses"]:checked')].map(c => c.value);
 

//let turnoselecioando = document.querySelector('input[name=turno]:checked')
//let turno = turnoselecioando ? turnoselecioando.value : "Não informado"


//let interesses = Array. from(document.querySelectorAll('input[name=turno]:chekced'))
//.map(checkbox=> checkbox.value)

//let obs = document.getElementById("obs").value

alert("itens cadastrados: " + nome + "," + sobrenome + "," + email+","+senha+","+data+ ","+telefone+"," +estado+","+turno+","+interesses+","+obs+",")
}