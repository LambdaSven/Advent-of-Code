const fs = require('node:fs');

const input = fs.readFileSync('../../inputs/day1.txt').toString().trim();
const data = input.split('\n').map(Number);

function p1(data) {
  const counts = {};
  for(const e of data) {
    counts[e] ? counts[e]++ : counts[e] = 1
  }
  const arr = [];
  for(const k of Object.keys(counts)) {
    arr.push({k, v: counts[k]})
  }
  arr.sort((a, b) => b.v - a.v);
  return arr[0].k * arr[1].k * arr[2].k
};

function p2(data) {
  const counts = {};
  for(const e of data) {
    counts[e] ? counts[e]++ : counts[e] = 1
  }
  const arr = [];
  for(const k of Object.keys(counts)) {
    arr.push({k, v: counts[k]})
  }
  arr.sort((a, b) => a.v - b.v);
  return arr[0].k * arr[1].k * arr[2].k
};

console.log(`P1: ${p1(data)}, P2: ${p2(data)}`)