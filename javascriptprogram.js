const sum=(a,b)=>{
    return a+b;
}
console.log(sum(10,20));

const square=(n)=>{
    return n*n
}
console.log(square(4));

const reverse=(str)=>{
    return str.split("").reverse().join("");
}
console.log(reverse("Hello"));

const arraysum=(arr)=>{
    let sum=0;
    for(let item of arr){
        sum = sum + item;
    }
    return sum;
}
console.log(arraysum([10,20,30]));

const table=(n)=>{
    for(i=1;i<=10;i++){
        console.log(n + "*" + i + "=" + (n*i));
    }
}
table(2);

const leapyear=(year)=>{
    if(year % 400 == 0||year % 4 == 0 && year % 100 != 0){
        return "leapyear";
    }
    else
        return "not a leapyear";
}
console.log(leapyear(2023));
console.log(leapyear(2024));