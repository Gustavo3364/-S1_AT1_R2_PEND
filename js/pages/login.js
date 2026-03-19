const container = document.querySelector(".container");
const registerBtn = document.querySelector(".register__btn");
const loginBtn = document.querySelector(".login__btn");
const nome = document.getElementById("nome");
const idade = document.getElementById("idade");
const CPF = document.getElementById("CPF");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");
const email = document.getElementById("email");
const form = document.getElementById("formulario");
const msgError = document.getElementsByClassName("msgError")[0];


registerBtn.addEventListener("click", () => {
  container.classList.add("active");
});

loginBtn.addEventListener("click", () => {
  container.classList.remove("active");
});

const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const regexNome = /^[a-zA-ZÀ-ÿ\s]+$/;
const regexPassword = /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{10,}$/;
const regexIdade = /^(?:[1-9][0-9]?|1[0-1][0-9]|120)$/;
const regexCPF = /^\d{3}\.?\d{3}\.?\d{3}-?\d{2}$/;



nome.addEventListener("input", (event) =>{
    console.log("Nome digitado:", event.target.value)


    if (event.target.value.length < 3) {
        console.log("O nome precisa ser maior que 3 caracteres!")
    }

    //Estamos verificando se o nome é valido ou não
    //Nome invalido seria: nome com numero, underline, caracter especial
    if (!regexNome.test(event.target.value)){
        console.log("Nome Inválido")
    }
})

idade.addEventListener("input" , (event) => {
    event.target.value = event.target.value.replace(/\D/g, "");
    console.log(idade);
})

email.addEventListener("input" , (event) => {
 
    console.log(regexEmail.test(event.target.value));

    if(!regexEmail.test(event.target.value)){
        console.log("E-mail inválido!")
    }
})

CPF.addEventListener("input" , (event) => {
  event.target.value = event.target.value.replace(/\D/g, "");
    console.log(CPF);
    
})

password.addEventListener("input" , (event) => {
    console.log(regexPassword.test(event.target.value));

    if(!regexPassword.test(event.target.value)){
        console.log("Senha inválida!")
    }
})

confirmPassword.addEventListener("input" , () => {
    if(confirmPassword.value !== password.value){
        console.log("Senha inválida!")
    }
})

function verificarSenhas() {

    if(confirmPassword.value !==(password.value)){
        console.log("Senhas diferentes!")
    }
}

const checkPassword = () => {
    

     const senhaValida = regexPassword.test(password.value)
     const senhaCorreta = password.value === confirmPassword.value;

     return senhaValida && senhaCorreta
}

const checkIdade = () => {
    const valor = parseInt(idade.value);
     return regexIdade.test(idade.value) && valor >= 18;
}

const checkCPF = () => {
    const cpf = CPF.value.replace(/\D/g, "");
     return regexCPF.test(CPF.value) && cpf.length === 11;
}



const createDisplayMsgError = (mensagem) =>{
    msgError.textContent = mensagem;

    setTimeout(() =>{
        msgError.textContent = "";
    }, 5000)
}

const checkNome = () => {
     return regexNome.test(nome.value) && nome.value.length > 3

}

form.addEventListener("submit", (event) =>{
    event.preventDefault();

    if (!checkNome()){
        createDisplayMsgError("Nome inválido, só é permitido letras")
        return;
    }

    if (!regexEmail.test(email.value)){
        createDisplayMsgError("Email inválido")
        return;
    }

    if (!checkPassword()){
        createDisplayMsgError("É necessario no minimo 10 digitos, letra maiuscula, numero e um simbolo")
        return
    }

    if (!checkIdade()){
        createDisplayMsgError("Idade inválido")
        return
    }

    if (!checkCPF()){
        createDisplayMsgError("CPF inválido")
        return
    }

    console.log("Formulario aprovado!")
})

