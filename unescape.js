#!/usr/bin/env bun
const input = process.argv.slice(2).join(' ');
console.log(JSON.parse('"' + input + '"'));
