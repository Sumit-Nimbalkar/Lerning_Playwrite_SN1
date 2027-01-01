//if (ourStatuscode >= 200 & ourStatuscode <300)

//Normal - 
function validationstatuscode(status) {
    if (status >= 200 && status <= 300) {
        console.log("Request is fine")
    }
}

validationstatuscode(203);  //Request is fine

//Function as Expression
const validationstatuscode_Expression = function (status) {
    if (status >= 200 && status <= 300) {
        console.log("Request is fine")
    }
}

validationstatuscode_Expression(203); //Request is fine

//Arrow function - 
const validationstatuscode_Arrow = (status) => (status >= 200 && status <= 300) ? "Request is fine" : "request is wrong";

console.log(validationstatuscode_Arrow(204)); //Request is fine