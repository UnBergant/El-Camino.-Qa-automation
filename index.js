chalk = require('chalk');
figlet = require('figlet');
readlineSync = require('readline-sync');

const users = [
    { name: 'admin adminych', age: 66 },
    { name: 'user userovich', age: 30 },
    { name: 'guest guestov', age: 20 },
    { name: 'superuser superovich', age: 40 },
    { name: 'test testovich', age: 18 },
];

function checkValidAge(age) {
  if (age < 18) {
    console.log(chalk.red("Вы должны быть старше 18 лет"));
    return false;
  }
  return true;
}

function showAllUsers() {
    console.log(chalk.magenta("Список пользователей:"));
    users.forEach((user, index) => {   
        console.log(chalk.blue(`${index + 1}. Имя: ${user.name}, Возраст: ${user.age}`));
        console.log(chalk.blue((index + 1) + "Имя: " + user.name + "Возраст: " + user.age));
    });
}

function main() {
    console.log(figlet.textSync("El Camino"));

    while (true) {
        const answer = readlineSync.question(chalk.yellow("Хотите создать пользователя? (да/нет): "));
        if (answer.toLowerCase() === "да") {
            const name = readlineSync.question(chalk.yellow("Введите ваше имя: "));
            const age = readlineSync.question(chalk.yellow("Введите ваш возраст: "));
            const user = { name: name, age: age };

            if (!checkValidAge(user.age)) {
                continue;
            }

            users.push(user);
            console.log(chalk.green("Пользователь успешно создан:"));
            console.log(chalk.blue(`Имя: ${user.name}, Возраст: ${user.age}`));
            showAllUsers();
        } else if (answer.toLowerCase() === "нет") {
            console.log(chalk.green("Вы вышли из программы"));
            break;
        } else {
            console.log(chalk.red("Пожалуйста, введите 'да' или 'нет'"));
        }
    }
}

main();