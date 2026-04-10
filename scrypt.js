                                                                                                // Dz 2

//1)

// let celsius = 25
// let fahrenheit = celsius * 9 / 5 + 32
// console.log(fahrenheit)

//2)

// let daysInMonth = 30
// let hoursInMonth = daysInMonth * 24
// let minutesInMonth = hoursInMonth * 60
// console.log("Часов:", hoursInMonth)
// console.log("Минут:", minutesInMonth)

//3)

// let helth = 100
// let energy = 100
// console.log(helth - 10)
// console.log(energy - 20)

//4)

// let totalPrice = 100
// let discoutnedPrice = totalPrice * 0.9
// console.log(`Ціна зі знижкою : ${discoutnedPrice}`)

//5)

// const floatNumber = 12.78
// const roundedDown = Math.floor(floatNumber)
// console.log(roundedDown)

//6)

// const floatString ="45.67"
// const parsedFloat = parseFloat(floatString)
// console.log(parsedFloat)

//7)

// const intString = "123"
// const parsedInt = parseInt(intString)
// console.log(parsedInt)

//8)

// const number = 144
// const sqrtNumber  = Math.sqrt(number)
// console.log(sqrtNumber)

//9)

// const integer = 42
// const stringNumber = "256"
// const convertedInt = parseInt(stringNumber)
// const convertedString = integer.toString()
// console.log(convertedInt)
// console.log(convertedString)




                                                                                                    //DZ 3 

//1)

// let result = 5+5+'5'
// console.log(typeof result)

//2)

// const email = "vitalii31051959@gmail.com"
// const symbol =  email.includes("@")
// const length = email.length
// console.log(symbol)
// console.log(length)

//3)

// const one = "My"
// const two = "name"
// const three =  "is"
// const fullName = `${one} ${two} ${three} Viktor`
// console.log(fullName)

//4)

// const userName = "Bob"
// const payment = 239
// alert(`Thank you ${userName} yours is ${payment} dollars`)


                                                                                                            //DZ 4 

//1)

// const title = prompt("Enter the title")
// const text = prompt("Enter the text")
// if (title && text) {
//     alert("Обидва поля заповнені")
// } else 
//     alert("Обидва поля порожні")

//2)

// const first = 5
// const second = 4
// const myNumber = first + second
// if (myNumber >= 10) {
//     console.log("Більше або дорівнює 10")
// } else 
//     console.log("Меньше 10")


//3)

// const text = "JavaSript"
// const example = "JavaScript"

// if (text === example) {
//     alert("Текст містить слово JavaScript")
// } else 
//     alert ("Текст не містить слово JavaScript")

//4)

// const myNumber = 21

// if (myNumber >= 10 && myNumber <= 20) {
//     alert( "Число входить в діапазон від 10 до 20")
// } else 
//     alert("Число не входить в діапазон від 10 до 20")


//5)

// const yourName = prompt("Введіть ваше ім'я")
// const email = prompt("Введіть вашу електронну адресу")
// const password = prompt("Введіть пароль від акаунта")
// if( yourName.length >= 3 && email.includes("@") && email.includes(".") && password.length >= 6) {
//     alert("Перенаправлення на іншу сторінку")
// } else 
//     alert("Данні введені не вірно")




                                                                                                            //DZ 5

//1)

// let drink = "Кава";

// switch (drink) {
//     case "Кава":
//         console.log("Ви обрали каву ")
//         break;

//     case "Чай":
//         console.log("Ви обрали чай ");
//         break;

//     case "Сік":
//         console.log("Ви обрали сік ")
//         break;

//     default:
//         console.log("Невідомий вибір")
// }


//2)

// const day = prompt("Введіть день тижня")
// switch (day) {
//     case "Понеділок":
//         console.log("Це робочий день")
//         break;
//     case "Вівторок":
//         console.log("Це робочий день")
//         break;
//     case "Середа":
//         console.log("Це робочий день")
//         break;
//     case "Четвер":
//         console.log("Це робочий день")
//         break;
//     case "П'ятниця":
//         console.log("Це робочий день")
//         break;
//     case "Субота":
//         console.log("Це вихідний")
//         break;
//     case "Неділя":
//         console.log("Це вихідний")
//         break;
//         default : 
//         console.log("Такого дня не існує")
// }


//3)

// const month = prompt("Введіть місяць")

// switch (month) {
//     case "Січень":
//         alert("Це зима")
//         break;
//     case "Лютий":
//         alert("Це зима")
//         break;
//     case "Березень":
//         alert("Це весна")
//         break;
//     case "Квітень":
//         alert("Це весна")
//         break;
//     case "Травень":
//         alert("Це весна")
//         break;
//     case "Червень":
//         alert("Це літо")
//         break;
//     case "Липень":
//         alert("Це літо")
//         break;
//     case "Серпень":
//         alert("Це літо")
//         break;
//     case "Вересень":
//         alert("Це осінь")
//         break;
//     case "Жовтень":
//         alert("Це осінь")
//         break;
//     case "Листопад":
//         alert("Це осінь")
//         break;
//     case "Грудень":
//         alert("Це зима")
//         break;
//         default : 
//         alert("Такого місяця не існує")
// }


//4)

// const color = prompt("Який зараз колір на світлофорі?")
// switch (color) {
//     case "Зелений":
//         alert("Можешь йти")
//         break
//     case "Жовтий":
//         alert("Трохи почекай")
//         break
//     case "Червоний":
//         alert("Стій!")
//         break
//     default:
//         alert("Ти впевнений?")
//         break
// }


//5)
// let a = Number(prompt("Введіть перше число:"))
// let b = Number(prompt("Введіть друге число:"))
// let operator = prompt("Введіть оператор (+, -, *, /):")

// let result

// switch (operator) {
//     case "+":
//         result = a + b
//         console.log("Результат:", result)
//         break;

//     case "-":
//         result = a - b
//         console.log("Результат:", result)
//         break;

//     case "*":
//         result = a * b
//         console.log("Результат:", result)
//         break;

//     case "/":
//         if (b === 0) {
//             console.log("Попередження: ділення на нуль неможливе!")
//         } else {
//             result = a / b
//             console.log("Результат:", result)
//         }
//         break;

//     default:
//         console.log("Невідомий оператор")
// }