function findGreater(a, b){
    if(a>b){
        return "A is greater than B";
    } else if(b>a){
        return "B is greater than A";
    } else {
        return "A and B are equal";
    }
}
console.log(findGreater(20, 10));
console.log(findGreater(5, 15));
console.log(findGreater(8, 8));