// Настройки маршрутного листа.
// apiKey и databaseURL взяты из вашего опросника (тот же проект Firebase).
// teams: название команды (его видят студенты) и служебный email,
// под которым вы заводите команду в Firebase → Authentication → Users.
// Пароль задаётся там же, в консоли Firebase (не короче 6 символов), в этот файл его НЕ пишем.
window.ROUTE_CONFIG = {
  apiKey: "AIzaSyC_5ctvte__gZWt9CrBY09JcIW6KfFwod0",
  databaseURL: "https://opros-seminar-default-rtdb.europe-west1.firebasedatabase.app",
  hostEmail: "madavlatova1992@gmail.com",
  teams: [
    { name: "Команда 1",  email: "komanda1@example.com" },
    { name: "Команда 2",  email: "komanda2@example.com" },
    { name: "Команда 3",  email: "komanda3@example.com" },
    { name: "Команда 4",  email: "komanda4@example.com" },
    { name: "Команда 5",  email: "komanda5@example.com" },
    { name: "Команда 6",  email: "komanda6@example.com" },
    { name: "Команда 7",  email: "komanda7@example.com" },
    { name: "Команда 8",  email: "komanda8@example.com" },
    { name: "Команда 9",  email: "komanda9@example.com" },
    { name: "Команда 10", email: "komanda10@example.com" }
  ]
};
