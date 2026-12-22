// Bài S2 - dựng repo todo-s2 (chạy một lần, trong thư mục S2):  node tao_repo.js
// Dựng lại từ đầu:  node tao_repo.js --lam-lai
'use strict';
const path = require('path');
const M = require(path.join(__dirname, '..', 'cong_cu', 'du_an_mau.js'));

M.taoRepo(path.join(__dirname, 'todo-s2'), [M.COMMIT_GOC], { 'ban_luu.txt': M.BAN_LUU });
