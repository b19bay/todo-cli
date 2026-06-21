const fs = require("fs");
const FILE = "todos.json";
function load() { return fs.existsSync(FILE) ? JSON.parse(fs.readFileSync(FILE)) : []; }
function save(t) { fs.writeFileSync(FILE, JSON.stringify(t, null, 2)); }
const [, , cmd, ...args] = process.argv;
const todos = load();
if (cmd === "add") { todos.push({ text: args.join(" "), done: false }); save(todos); console.log("✅ Added"); }
else if (cmd === "done") { const i = parseInt(args[0]); if (todos[i]) { todos[i].done = true; save(todos); } }
else if (cmd === "list") { todos.forEach((t, i) => console.log(`${i}. [${t.done ? "x" : " "}] ${t.text}`)); }
