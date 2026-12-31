function calculateGrade(marks){
    if (marks < 0 || marks > 100){
        return "Invalid marks";
    } else if(marks >= 90){
        return "A+";
    } else if(marks >= 80){
        return "A";
    } else if(marks >= 70){
        return "B";
    } else if(marks >= 60){
        return "C";
    } else if(marks >= 50){
        return "D";
    } else if (marks >= 40){
        return "E";
    }  else {
        return "F";
    }
}

let marks = 5;
let grade = calculateGrade(marks);
console.log(`The grade for marks ${marks} is: ${grade}`);