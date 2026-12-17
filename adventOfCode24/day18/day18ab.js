"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var BFS_1 = require("./BFS");
var fs = require("node:fs");
var isTest = false;
// @ts-ignore
fs.readFile(isTest ? 'input-test.txt' : 'input.txt', 'utf8', function (err, data) {
    if (err)
        throw err;
    var firstKB = isTest ? 12 : 1024;
    var input = data.split('\n');
    var points = input.slice(0, firstKB);
    var otherPoints = input.slice(firstKB);
    var edge = isTest ? 6 : 70;
    for (var _i = 0, otherPoints_1 = otherPoints; _i < otherPoints_1.length; _i++) {
        var point = otherPoints_1[_i];
        points.push(point);
        var grid = Array(edge + 1).fill(0).map(function () { return Array(edge).fill(0); });
        for (var i = 0; i <= edge; i++) {
            for (var j = 0; j <= edge; j++) {
                grid[i][j] = points.includes("".concat(i, ",").concat(j)) ? '#' : '.';
            }
        }
        console.log(grid.map(function (line) { return line.join(''); }).join('\n'));
        var bfs = new BFS_1.BFS(grid);
        var result = bfs.findShortestPath({ x: 0, y: 0 }, { x: edge, y: edge });
        if (result && result.cost !== Infinity) {
            console.log(result.cost);
            // 450 ne
        }
        else {
            console.log('Path not found', point);
            break;
        }
    }
});
