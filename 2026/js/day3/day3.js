const fs = require('node:fs');

const input = fs.readFileSync('../../inputs/day3.txt').toString().trim();
const arrarr = input.split('\n').map(e => e.split(''));

function toPoints(data) {
  const points = []
  let y = 0;
  for(const r of data) {
    let x = 0;
    for(const c of r) {
      if(c == '#') {
        points.push({x: x, y: y});
      }
      x++;
    }
    y++;
  } 
  return points;
}

const data = toPoints(arrarr)

function findPoint(x, y, points) {
  return points.find((e) => e.x === x && e.y === y);
}

function p1(points) {
  let counter = 0;
  for(const p1 of points) {
    for(const p2 of points) {
      if(!(p1.y === p2.y)|| p2.x <= p1.x) continue;
      const dist = p2.x - p1.x
      if(findPoint(p1.x, p1.y+dist, points) && findPoint(p2.x, p2.y+dist, points)) counter++;
    }
  }
  return counter;
}

function p2(points) {
  let counter = 0;
  for(const p1 of points) {
    for(const p2 of points) {
      if(p2.x <= p1.x || p2.y < p1.y) continue;
      const distx = p2.x - p1.x;
      const disty = p2.y - p1.y;
      const p3 = findPoint(p2.x-disty, p2.y+distx, points);
      const p4 = findPoint(p1.x-disty, p1.y+distx, points);
      if(p3 && p4) counter++;
    }
  }
  return counter;
}

console.log(`P1: ${p1(data)} P2: ${p2(data)}`)