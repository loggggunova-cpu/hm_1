document.addEventListener("DOMContentLoaded", function () {

    // Задача 1 \\
    
    let str = 'abcde';

    alert(str[0]);
    alert(str[1]);
    alert(str[4]);

    // Задача 2 \\
    
    let a = parseInt(prompt("Введите первое число:"));
    let b = parseInt(prompt("Введите второе число:"));
    console.log(a > 0 || b > 0);

    // Задача 3 \\
    
    let age = parseInt(prompt("Введите возраст:"));
    if (age >= 18) {
        console.log("Совершеннолетний");
    } else {
        console.log("Несовершеннолетний");
    }
});