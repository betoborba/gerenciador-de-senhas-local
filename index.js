import bcrypt from "bcrypt" // importa o pacote bcrypt
const password = "test1234"; // define uma senha teste

const hash = bcrypt.hashSync(password, 10) // usa a função hashsync para criptrografar a senha, com 10 rodadas de salt
                                            //  um fator de custo de 2 elevado a 10 = 1024 (2 x 2 x 2 x 2 x 2..)
console.log()
console.log(`My hashed passord is: ${hash}`); 
console.log()
