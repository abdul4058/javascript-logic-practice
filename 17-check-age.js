function checkAge(age){
    if(age <= 0){
        return "Invalid age";
    }else if(age >= 60){
        return "Senior Citizen";
    }else if(age >= 18){
        return "Adult";
    }else if(age >= 13){
        return "Teenager";
    }else{
        return "Child";
    }
}
console.log(checkAge(25)); // Adult
console.log(checkAge(10)); // Child
console.log(checkAge(15)); // Teenager
console.log(checkAge(65)); // Senior Citizen
console.log(checkAge(-5)); // Invalid age