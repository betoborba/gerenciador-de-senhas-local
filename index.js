import bcrypt from "bcrypt" // importa o pacote bcrypt
import promptModule from "prompt-sync"; 
const prompt = promptModule(); // instancia prompt para usar a funcionalidade async-await
const mockDB = { password: {} }; // define um objeto para representar um banco de dados local 
//const password = "test1234"; // define uma senha teste

//const hash = bcrypt.hashSync(password, 10) // usa a função hashsync para criptrografar a senha, com 10 rodadas de salt
                                            //  um fator de custo de 2 elevado a 10 = 1024 (2 x 2 x 2 x 2 x 2..)
//console.log()
//console.log(`My hashed passord is: ${hash}`); 
//console.log()

const saveNewPassword = (password) => {
    mockDB.hash = bcrypt.hashSync(password, 10); // criptrografa em texto puro e salva o hash das senha na chave hash no banco de dados local
    console.log("password has been saved");
    showMenu(); // chama a função showMenu

};

const compareHashPassword = async (password) => { // define uma funçao personalizada para compara uma senha em texto puro com uma senha criptrografada
    await bcrypt.compare(password, mockDB.hash); // compara a senha inseridade com o valor do banco de dados local 
};

const promptNewPassword = () => {
    const response = prompt("Enter a main password: "); // solicita digitar uma senha mestre
    return saveNewPassword(response) // salva a entrada do usuário usando saveNewPassword
};

const promptOldPassword = async () => {
    let verified = false; // define uma flaga para rastrer
    while (!verified) {
        const response = prompt("Enter your password: "); // solicita ao usuário para digitar novamente a senha mestre existente
        const result = await compareHashPassword(response); // compara a entrada com a senha scriptrografida armazenada
        if (result) {
            console.log("Password verified. ");
            verified = true // define a flag de verificaçãoo como true assim que a senha for validada
            showMenu(); // exibe o menu, caso a senha estiver correta
        } else {
            console.log("password incorrect. Try again.") // exibe erro caso a senha esteja incorreta
        }
    }
};

const showMenu = async () => {
    console.log( `
        1. View password 
        2. Manege new password
        3. Verify password
        4. Exit`) // solicita ao usuário que seleicione uma em 4 opções
    const response = prompt(">");

    if (response === "1") viewPasswords(); // após selecionar um valor de 1 a 4, o usuário pode visualizar suas senhas e adicionar
    else if (response === "2") promptManageNewPassword();
    else if (response === "3") promptOldPassword();
    else if (response === "4") process.exit();
    else {
        console.log(`That's an invalid response.`);
        showMenu();
    }
};

const viewPasswords = () => {
    const { password } = mockDB; // desestrutura a senha do mockDB
    Object.entries(password).forEach(([key, value], index) => {
        console.log(`${index + 1}. ${key} => ${value}`); // intera as senhas no banco de dados local e as exibe no console
    }); // 
    showMenu() // chama o menu com a opções 
};

const promptManageNewPassword = () => {
    const source = prompt("Enter name for password: "); // solicita ao usuário que adicione um nome de origem e nova senha para gerenciar
    const password = prompt("Enter password to save: ");

    mockDB.password[source] = password; // salva o par origem e senha no mockDB
    console.log(`password for ${source} has been saved!`)
    showMenu();
}; 

if (!mockDB.hash) promptNewPassword(); // verifica se existe uma senha local salva ou se precisa digitar uma nova senha principal
else promptOldPassword();