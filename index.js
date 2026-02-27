"use strict";
// 1 - masala
Object.defineProperty(exports, "__esModule", { value: true });
// const numbers: number[] = [4, 7, 2, 9, 1];
// function getMaxNumber(): number {
//   return Math.max(...numbers);
// }
// console.log(getMaxNumber());
// 2 - masala
// const names: string[] = ["Ali", "Vali", "Hasan", "Husan", "Aziza"];
// function getNameLenghth():string[] {
//     let res = names.filter((n) => {
//         return n.length > 4
//     })
//     return res
// }
// console.log(getNameLenghth());
// 3 - masala
// function sumArray(arr: number[]): number {
//   let sum = 0;
//   for (const num of arr) {
//     sum += num;
//   }
//   return sum;
// }
// console.log(sumArray([1, 2, 3]));
// 4 - masala
// const data: (string | number)[] = [1, "Salom", 2, "TS", 5];
// function onlyNumbers(): number[] {
//   let res = data.filter((i) => {
//     return typeof i === "number";
//   });
//   return res;
// }
// console.log(onlyNumbers());
// 5 - masala
// type User = {
//   id: number;
//   name: string;
//   isActive: boolean;
// };
// const users: User[] = [
//   { id: 1, name: "Ali", isActive: true },
//   { id: 2, name: "Vali", isActive: false },
//   { id: 3, name: "Hasan", isActive: true },
// ];
// function getActives(): User[] {
//   const activeUsers = users.filter(user => user.isActive);
//   return activeUsers;
// }
// console.log(getActives());
// 6 - masala
// readonlyni olib tashlasa ishlaydi, readonly berib qo'yilsa faqat o'qish uchun
// o'zgartirib bo'lmaydi, qo'shib, o'chirib ham bo'lmaydi
// 7 - masala
// let user: [string, number] = ["Ali", 25];
// console.log(user);
// 8 - masala
// function getUserInfo(): [string, number] {
//   return ["Ali", 25];
// }
// console.log(getUserInfo());
// 9 - masala
// const product: [string, number] = ["Laptop", 1200];
// const res = [...product];
// const [name, price] = product;
// console.log(res,name);
// 10 - masala
// type Response = [number, string];
// function serverResponse(status: number): Response {
//   if (status === 200) {
//     return [200, "OK"];
//   } else {
//     return [status, "ERROR"];
//   }
// }
// console.log(serverResponse(200));
// BONUS
// const students: [string, number][] = [
//   ["Ali", 90],
//   ["Vali", 75],
//   ["Hasan", 82],
//   ["Husan", 68],
//   ["Aziza", 95],
// ];
// function topStudents(students: [string, number][]): [string, number][] {
//   return students.filter(([name, score]) => score > 80);
// }
// console.log(topStudents(students));
//# sourceMappingURL=index.js.map