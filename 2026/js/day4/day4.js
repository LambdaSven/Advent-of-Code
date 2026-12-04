const fs = require('node:fs');

const input = fs.readFileSync('../../inputs/day4.txt')
                .toString()
                .split('\n')
                .map(e => e.trim())
                .map(e => e.split(''))

const testInput = fs.readFileSync('../../inputs/day4.test')
                .toString()
                .split('\n')
                .map(e => e.trim())
                .map(e => e.split(''))

function count_letters(barcode) {
  let count = 0;
  let seen = new Set();
  for(const l of barcode) {
    if(l !== '?' && !seen.has(l)){
      count++;
      seen.add(l);
    } 
  }
  return count;
}

function subdivide(arr, val) {
  const res = [];
  for(let i = 0; i < arr.length; i++) {
    //for each letter, we want the value in res[quot][rem] of index/val
    const quot = Math.floor(i/val);
    if(!res[quot]) res[quot] = [];
    const rem = i%val;
    res[quot][rem] = arr[i];
  }
  return res;
}

function compareArr(arr1, arr2) {
  for(let i = 0; i < Math.max(arr1.length, arr2.length); i++) {
    if(arr1[i] && arr2[i]) {
      if(arr1[i] !== arr2[i] && !(arr1[i] === '?' || arr2[i] === '?')) {
        return false;
      }
    }
  }
  return true;
}

function compareDivisions(divArr) {
  for(const arr of divArr) {
    for(const arr2 of divArr) {
      if(arr === arr2) continue;
      if(!compareArr(arr, arr2)) return false;
    }
  }
  return true;
}

function p1(input) {
  let sum = 0;
  for(const b of input) {
    const l = count_letters(b);
    if(l === 0) {
      sum++;
      continue;
    }

    for(let i = l; i <= b.length; i++) {
      const test = subdivide(b, i);
      if(compareDivisions(test)) {
        sum += i;
        break;
      }
    }
  }
  return sum;
}

const input2 = fs.readFileSync('../../inputs/day4.txt')
                .toString()
                .split('\n')
                .map(e => e.trim())
                .join('')

function p2(input) {
  for(let i = 1; i < input.length; i++) {
    const divs = subdivide(input, i);
    if(compareDivisions(divs)) return i;
  }
}

console.log(`P1: ${p1(input)} P2: ${p2(input2)}`);