// FUNCTION
// Independent reusable block of code

function welcomeMessage() {
    console.log("Welcome to Employee Management System");
}

welcomeMessage();


// CLASS
// Blueprint for creating employee objects

class Employee {

    // Properties
    name = "Sumit";
    age = 28;
    department = "QA";

    // METHOD 1
    login() {
        console.log(this.name + " logged in successfully");
    }

    // METHOD 2
    logout() {
        console.log(this.name + " logged out successfully");
    }

    // METHOD 3
    displayDetails() {
        console.log("Name:", this.name);
        console.log("Age:", this.age);
        console.log("Department:", this.department);
    }
}


// OBJECT
// Creating an instance of Employee class

let emp1 = new Employee();


// Calling methods using object

emp1.login();
emp1.displayDetails();
emp1.logout();

/* 
Output =>
Welcome to Employee Management System
Sumit logged in successfully
Name: Sumit
Age: 28
Department: QA
Sumit logged out successfully
 */