const accountId = 144553
let accountEmail = "gunjan@google.com"
var accountPassword = "12345"
accoutnCity = "Delhi" //avoid this as it will create a global variable and can be accessed anywhere in the code which is not good for security
let accountState; //result undefined

// accountId = 2 //not allowed
accountEmail = "gunnu@gmail.com"
accountPassword = "123"
accountCity = "Noida"

/*
Prefer not to use var because of issue in block scope and functional scope
*/

console.table([accountId , accountEmail, accountPassword, accountCity , accountState])