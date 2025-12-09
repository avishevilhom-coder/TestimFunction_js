const ps = require('prompt-sync');
const prompt = ps();


/*

const tasks = [
    { 
        id: 1, 
        title: "Изучить объекты в JS", 
        deadline: "2024-11-30", 
        priority: "high",
        completed: false 
    },
    { 
        id: 2, 
        title: "Сделать проект на GitHub", 
        deadline: "2024-12-15", 
        priority: "medium",
        completed: true 
    },
    { 
        id: 3, 
        title: "Купить продукты", 
        deadline: "2024-11-25", 
        priority: "low",
        completed: false 
    },
    { 
        id: 4, 
        title: "Позвонить маме", 
        deadline: "2024-11-20", 
        priority: "medium", 
        completed: false 
    }
];


function getIncompleteTasks (TaskArray){
return TaskArray.filter(task => !task.completed);
}




function getTasksByPriority(TaskArray,Prioritet){
   return TaskArray.filter(task => task.priority === Prioritet);
}

console.log(getIncompleteTasks(tasks))
console.log(getTasksByPriority(tasks, "medium"))








function Alvaleble(Rubles){
    const rounded = Rubles.toFixed(2);
    const withSpaces = Rubles.toLocaleString("ru-Ru");
    return withSpaces + " Рубли";
}

console.log(Alvaleble(1000));
console.log(Alvaleble(100));
console.log(Alvaleble(100000000));








function ISValidAmail (email){
if(!email.includes("@")){
     return false;
    }
if(!email.includes(".")){
   
    return false;
}
return true;

}
console.log(ISValidAmail("avishevilhom@gmail.com"));
console.log(ISValidAmail("avishevilhomgmail.com"));
console.log(ISValidAmail("avishevilhom@gmailcom"));










function Calculator (Operasia1 , Operasiya2, Znak){
    switch(Znak){
        case '+':
            return Operasia1 + Operasiya2;
           break;
           case '-':
            return Operasia1 - Operasiya2;
           break;
           case '*':
            return Operasia1 * Operasiya2;
           break;
           case '/':
            if(Operasiya2 === 0){
                return "Нельзя делить на ноль";
            }
            return Operasia1 / Operasiya2;
           break;
           default:
            return "Не правильно написано";
            break;
    }
}
console.log(Calculator(10,10,"+"))
console.log(Calculator(10,10,"-"))
console.log(Calculator(10,10,"*"))
console.log(Calculator(10,0,"/"))









let ChoiseDva;

do {

const products = [
    { name: "Телефон", price: 500, category: "электроника", rating: 4.5 },
    { name: "Футболка", price: 25, category: "одежда", rating: 4.0 },
    { name: "Книга", price: 15, category: "книги", rating: 4.8 },
    { name: "Наушники", price: 100, category: "электроника", rating: 4.3 },
    { name: "Джинсы", price: 60, category: "одежда", rating: 4.2 }
];

console.log("1.Все электронные товары ");
console.log("2.Товары дешевле 50 с рейтингом выше 4.0 ");
console.log("3.Только названия дорогих товаров ");
console.log("4.Среднюю цену электроники" );
console.log("5.Выход" );

ChoiseDva = Number(prompt("Выберите пункт (1-5): "));


switch(ChoiseDva){
    
    case 1:
         const Elektronika = products.filter(products => products.category === "электроника");
         console.log(Elektronika);
break;
    case 2:
        const DeshevleSreytingom4 = products.filter(products => products.price < 50 && products.rating > 4.0 );
        console.log(DeshevleSreytingom4);
break;
    case 3:
        const DorogiyePrice = products.filter(p => p.price > 30).map(p => p.name);
        console.log(DorogiyePrice);
break;
    case 4:
        const SredniyeZnacheniye = products.filter(p => p.category === "электроника")
        const TotalObshiye = SredniyeZnacheniye.reduce((sum, products)=> sum + products.price , 0);
        const SredniyeFinal = TotalObshiye / SredniyeZnacheniye.length;
        console.log(SredniyeFinal);
break;
case 5:
    console.log("Досвидания ");
    break;
default:
    console.log("От 1 до 4 ");
    break;
}

}while (ChoiseDva !== 5);
*/      