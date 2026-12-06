const fs = require('node:fs');

const input = fs.readFileSync('../../inputs/day5.txt').toString().trim();
const data = input.split(' ');

const con = new RegExp(/\[(\d)\]/);
const mul = new RegExp(/\[\*(\d)\]/)
const div = new RegExp(/\[\/(\d)\]/);
const conv = new RegExp(/\[(\d)->(\d)\]/);
const oct = new RegExp(/\[oct\]/)
const bksp = new RegExp(/\[bksp\]/)

function calculate(input, res) {
  if(input.match(con)) {
    const num = input.match(con);
    if(res.length === 4) {
      return res;
    } else if(res === "0") {
      return `${num[1]}`;
    } else {
      return `${res}${num[1]}`
    }
  } else if (input.match(mul)) {
    const num = input.match(mul);
    let temp = Number(res);
    temp *= num[1];
    return `${temp}`.length > 4 ? res : `${temp}`
  } else if (input.match(div)) {
    const num = input.match(div);
    let temp = Number(res);
    temp = Math.floor(temp / num[1]);
    return `${temp}`
  } else if (input.match(conv)) {
    const num = input.match(conv);
    return res.replaceAll(num[1], num[2]);
  } else if (input.match(oct)) {
    const num = Number(res);
    return num.toString(8).length > 4 ? res : num.toString(8);
  } else if (input.match(bksp)) {
    if(res.length === 1) {
      return '0'
    } else {
      return res.substring(0, res.length - 1);
    }
  }
}

function equation(input) {
  let res = '0';
  for(const e of input) {
    res = calculate(e, res)
  }
  return res;
}

function p1(data) {
  const seen = new Set();
  let sum = 0;
  for(const a of data) {
    for (const b of data) {
      for (const c of data) {
        const val = Number(equation([a, b, c]));
        if(!seen.has(val)) {
          seen.add(val);
          sum += val;
        }
      }
    }
  }
  return sum;
};

function getRandomInt(max) {
  return Math.floor(Math.random() * max);
}

// this worked but uh, is not at all a real solution
// it only sometimes spits out the right result, and takes a long time
// this bets on statistically finding all the possible numbers through scale
// of random chance rather than doing any real solution
function p2(data) {
  const seen = new Set();
  const calculated = new Set();
  let old_sum = -1;
  let sum = 0;
  //lets just do it randomly with statistics
  for(let i = 0; i < 100_000_000_000; i++) {
    if(i % 1_000_000 === 0) {
      if(old_sum === sum) break;
      console.log(i);
      old_sum = sum;
    }
    const number_elements = getRandomInt(50);
    const ins = [];
    for(let j = 0; j < number_elements; j++) {
      ins.push(data[getRandomInt(data.length)]);
    }
    if(calculated.has(ins.join(''))) continue;
    const res = equation(ins);
    if(res.length > 4) {
      throw new Error('you broke something')
    }
    if(!seen.has(res)) {
      sum += Number(res);
      seen.add(res);
    }
  }
  return sum;
};

console.log(`P1: ${p1(data)}, P2: ${p2(data)}`)

//console.log(p1("[9] [*9] [/2] [1->9] [oct] [bksp]".split(' ')))
