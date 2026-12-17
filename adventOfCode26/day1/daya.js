"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var node_fs_1 = require("node:fs");
node_fs_1.default.readFile('input.txt', 'utf8', function (err, data) {
    var _a;
    if (err)
        throw err;
    var input = data.split('\n');
    var occurs = {};
    for (var i = 0; i < input.length; i++) {
        var key = input[i];
        occurs[key] = ((_a = occurs[key]) !== null && _a !== void 0 ? _a : 0) + 1;
    }
    console.log(Object.values(occurs));
});
