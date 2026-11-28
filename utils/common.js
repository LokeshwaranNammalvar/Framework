export function randomNumber() {
  return Math.floor(Math.random()  * 10000);  // 0 to 9999
}

export function randomEmail() {
  return "user" + randomNumber() + "@gmail.com";  //user2389@gmail.com
}