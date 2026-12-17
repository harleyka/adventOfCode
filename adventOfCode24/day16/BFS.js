"use strict";
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BFS = void 0;
var DIRECTIONS = [
    { x: 0, y: 1 }, // right
    { x: 1, y: 0 }, // down
    { x: 0, y: -1 }, // left
    { x: -1, y: 0 } // up
];
var BFS = /** @class */ (function () {
    function BFS(grid) {
        this.directions = DIRECTIONS;
        this.grid = grid;
        this.rows = grid.length;
        this.cols = grid[0].length;
    }
    BFS.prototype.calculateCost = function (prevDirection, newDirection) {
        if (prevDirection === newDirection) {
            return 1;
        }
        else {
            return 1001;
        }
    };
    BFS.prototype.findShortestPath = function (start, end, findAllPaths) {
        var _this = this;
        if (findAllPaths === void 0) { findAllPaths = false; }
        var visited = Array.from({ length: this.rows }, function () { return Array(_this.cols).fill(false); });
        var prev = Array.from({ length: this.rows }, function () { return Array.from({ length: _this.cols }, function () { return []; }); });
        var dir = Array.from({ length: this.rows }, function () { return Array(_this.cols).fill(null); });
        var cost = Array.from({ length: this.rows }, function () { return Array(_this.cols).fill(Infinity); });
        var foundPaths = new Set();
        var queue = [{
                point: start,
                currentDirection: 0,
                currentCost: 0,
                prevPoints: []
            }];
        visited[start.x][start.y] = true;
        cost[start.x][start.y] = 0;
        var resultPath = { cost: Infinity, path: [] };
        var minCost = Infinity;
        var paths = [];
        var makePath = function (end, prev) {
            var paths = [];
            if (!prev[end.x][end.y]) {
                return [[end]];
            }
            var generatePaths = function (point, currentPath) {
                if (!prev[point.x][point.y] || prev[point.x][point.y].length === 0) {
                    paths.push(__spreadArray([point], currentPath, true));
                    return;
                }
                for (var _i = 0, _a = prev[point.x][point.y]; _i < _a.length; _i++) {
                    var pred = _a[_i];
                    generatePaths(pred, __spreadArray([point], currentPath, true));
                }
            };
            generatePaths(end, []);
            return paths;
        };
        while (queue.length > 0) {
            var currentState = queue.shift();
            var currentPoint = currentState.point;
            var currentX = currentPoint.x;
            var currentY = currentPoint.y;
            var currentDirection = currentState.currentDirection;
            var currentCost = currentState.currentCost;
            var prevPoints = currentState.prevPoints;
            if (currentX === end.x && currentY === end.y) {
                console.log('path found', currentCost);
                var possiblePaths = makePath(end, prev);
                // let path: Point[] = []
                // let crawl: Point | null = end
                // while (crawl !== null) {
                //   path.push(crawl)
                //   crawl = prev[crawl.x][crawl.y][0] || null
                // }
                // path.reverse()
                if (currentCost < minCost) {
                    minCost = currentCost;
                    paths = __spreadArray([], possiblePaths, true);
                    resultPath.cost = currentCost;
                    resultPath.path = possiblePaths[0];
                }
                else if (currentCost === minCost) {
                    paths.push.apply(paths, possiblePaths);
                }
            }
            for (var i = 0; i < 4; i++) {
                // Skip if the direction is opposite of the previous one
                if (DIRECTIONS[i].x === DIRECTIONS[currentDirection].x * -1 && DIRECTIONS[i].y === DIRECTIONS[currentDirection].y * -1)
                    continue;
                var newX = currentX + this.directions[i].x;
                var newY = currentY + this.directions[i].y;
                var newCost = currentCost + this.calculateCost(currentDirection, i);
                if (newX >= 0 && newY >= 0 && newX < this.rows && newY < this.cols && this.grid[newX][newY] !== '#') {
                    if (newCost < cost[newX][newY]) {
                        cost[newX][newY] = newCost;
                        visited[newX][newY] = true;
                        prev[newX][newY] = [currentPoint];
                        dir[newX][newY] = i;
                        queue.push({
                            point: { x: newX, y: newY },
                            currentDirection: i,
                            currentCost: newCost,
                            prevPoints: __spreadArray(__spreadArray([], (prevPoints || []), true), [currentPoint], false)
                        });
                    }
                    else if (findAllPaths && newCost <= cost[newX][newY] + 5005) { // magic number
                        prev[newX][newY].push(currentPoint);
                        queue.push({
                            point: { x: newX, y: newY },
                            currentDirection: i,
                            currentCost: newCost,
                            prevPoints: __spreadArray(__spreadArray([], (prevPoints || []), true), [currentPoint], false)
                        });
                    }
                }
            }
        }
        if (findAllPaths) {
            for (var _i = 0, paths_1 = paths; _i < paths_1.length; _i++) {
                var path = paths_1[_i];
                for (var _a = 0, path_1 = path; _a < path_1.length; _a++) {
                    var p = path_1[_a];
                    foundPaths.add("".concat(p.x, ",").concat(p.y));
                }
            }
            var resultGrid = this.grid;
            for (var y = 0; y < this.rows; y++) {
                for (var x = 0; x < this.cols; x++) {
                    if (foundPaths.has("".concat(x, ",").concat(y))) {
                        resultGrid[x][y] = 'O';
                    }
                }
            }
            console.log(this.grid.map(function (line) { return line.join(''); }).join('\n'));
            return foundPaths.size;
        }
        return resultPath;
    };
    BFS.prototype.countBestPathTiles = function (start, end) {
        return this.findShortestPath(start, end, true);
    };
    return BFS;
}());
exports.BFS = BFS;
