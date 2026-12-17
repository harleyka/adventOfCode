"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var BFS_1 = require("./BFS");
var fs = require("node:fs");
fs.readFile('input-test.txt', 'utf8', function (err, data) {
    if (err)
        throw err;
    var input = data.split('\n');
    var grid = input.map(function (line) { return line.split(''); });
    var start = input.findIndex(function (line) { return line.includes('S'); });
    var startPoint = {
        x: start,
        y: input[start].indexOf('S')
    };
    var end = input.findIndex(function (line) { return line.includes('E'); });
    var endPoint = {
        x: end,
        y: input[end].indexOf('E')
    };
    var bfs = new BFS_1.BFS(grid);
    var result = bfs.countBestPathTiles(startPoint, endPoint);
    if (result) {
        console.log(result); // 98416
    }
    else {
        console.log('Path not found');
    }
});
