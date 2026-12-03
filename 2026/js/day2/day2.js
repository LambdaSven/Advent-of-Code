const fs = require('node:fs');

const data = fs.readFileSync('../../inputs/day2.txt').toString().trim();

const rainbow = 'roygbv'

function p1(data) {
  let pos = 1;
  let sum = 0;
  for(const c of data) {
    if(!rainbow.includes(c)) break;
    let steps = 0;
    for(let i = pos; ; i == rainbow.length - 1 ? i = 0 : i++) {
      steps++;
      if(rainbow[i] == c) {
        sum += steps;
        i == rainbow.length - 1 ? pos = 0 : pos = i+1 ;
        break;
      }
    }
  }
  return sum;
}

const sortOrder = {
  'r': 6,
  'v': 5,
  'b': 4,
  'g': 3,
  'y': 2,
  'o': 1
}

const sortedString = data.split('').sort((a, b) => sortOrder[b] - sortOrder[a]).join('');

//fun bonus solution
function p2(data) {
  let res = data.length * 6 - 5;
  for(const c of 'oygbv') {
    if(!data.includes(c)) res++;
    else break;
  }
  return res;
}

console.log(`P1: ${p1(data)}, P2: ${p1(sortedString)}, P2 (bonus): ${p2(data)}`);