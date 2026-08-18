let user = "admin";
let password = "";

if (user === "admin" && password === "TheMaster") {
    console.log("Welcome, admin!");
}else if (user == "" ) {
        console.log("Cancelled");
} else if (user === "admin" && password !=="TheMaster") {
    console.log("Invalid password.");
} else {
    console.log("Access denied.Cancelled.");
}
