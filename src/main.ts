import 'bootstrap';
import 'bootstrap/scss/bootstrap.scss';
import './main.sass';
import { initApp } from './ts/index.ts';

initApp();

// console.log('ts');

// let a = 1 + 2
// let b = a + 3
// let c = {
//   apple: a,
//   banana: b
// }
// let d = c.apple * 4
// console.log(d);
// console.log('Hello TypeScript!')

// const calculatorContainer = document.querySelector('.calculator');

// const calculator = (e:Event) => {
//   const target = e.target as HTMLElement;
//   const container = target.closest('.calculator');

//   if (!container) return;

//   const inputOne = container.querySelector('.input-one') as HTMLInputElement | null;
//   const inputTwo = container.querySelector('.input-two') as HTMLInputElement | null;
//   const result = container.querySelector('.result') as HTMLInputElement | null;

//   // Проверяем, что все элементы найдены
//   if (!inputOne || !inputTwo || !result) {
//     console.error('Не все элементы найдены');
//     return;
//   }

//   result.value = sum(inputOne.value, inputTwo.value);

// }

// const sum = (a:string, b:string):string => {
//   const numA = Number(a);
//   const numB = Number(b);

//   if (isNaN(numA) || isNaN(numB)) {
//     return 'Введены не корректные данные';
//   }

//   return (numA + numB).toString();
// }

// calculatorContainer?.addEventListener('input', calculator);

// document.querySelector<HTMLDivElement>('#app')!.innerHTML = /*html*/`
//   <div>
//     <h1 class="h1">Доска</h1>

//     .container

//   </div>
// `

// setupCounter(document.querySelector<HTMLButtonElement>('#counter')!)
