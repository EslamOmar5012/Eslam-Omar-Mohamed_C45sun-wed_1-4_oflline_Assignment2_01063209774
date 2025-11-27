const path = require("node:path");
const { EventEmitter } = require("node:events");
const fs = require("node:fs");
const fsPromices = require("node:fs/promises");
const os = require("node:os");

const event = new EventEmitter();

//1. Write a function that logs the current file path and directory.
const writeFileAndDirPath = () => {
  return { File: __filename, Dir: __dirname };
};

console.log(writeFileAndDirPath());
//////////////////////////////////////////////////////////

console.log("---------------------------------------------------------------");

//2. Write a function that takes a file path and returns its file name.
const returnFileName = (absPath) => path.basename(absPath);

console.log(returnFileName("/user/files/report.pdf"));
///////////////////////////////////////////////////////////

console.log("---------------------------------------------------------------");

// 3. Write a function that builds a path from an object.
const returnPathFromObject = (pathObj) => path.format(pathObj);

console.log(returnPathFromObject({ dir: "folder", name: "app", ext: ".js" }));
///////////////////////////////////////////////////////////

console.log("---------------------------------------------------------------");

//4. Write a function that returns the file extension from a given file path.
const returnFileExtention = (absPath) => path.extname(absPath);

console.log(returnFileExtention("/docs/readme.md"));
///////////////////////////////////////////////////////////

console.log("---------------------------------------------------------------");

//5. Write a function that parses a given path and returns its name and ext.
const returnNameAndExtention = (absPath) => {
  const { name: Name, ext: Ext } = path.parse(absPath);

  return { Name, Ext };
};

console.log(returnNameAndExtention("/home/app/main.js"));
///////////////////////////////////////////////////////////

console.log("---------------------------------------------------------------");

//6. Write a function that checks whether a given path is absolute.
const checkIsAbs = (p = "") => path.isAbsolute(p);

console.log(checkIsAbs("/home/user/file.txt"));
///////////////////////////////////////////////////////////

console.log("---------------------------------------------------------------");

//7. Write a function that joins multiple segments
const makePath = (...args) => path.join(...args);

console.log(makePath("src", "components", "App.js"));
///////////////////////////////////////////////////////////

console.log("---------------------------------------------------------------");

//8. Write a function that resolves a relative path to an absolute one.
const changePath = (p) => path.resolve(p);

console.log(changePath("./index.js"));
///////////////////////////////////////////////////////////

console.log("---------------------------------------------------------------");

//9. Write a function that joins two paths.
const concatTwoPaths = (p1, p2) => path.join(p1, p2);

console.log(concatTwoPaths("/folder1", "folder2/file.txt"));
///////////////////////////////////////////////////////////

console.log("---------------------------------------------------------------");

//10. Write a function that deletes a file asynchronously.
const deleteFile = (p) => {
  if (!path.isAbsolute(p)) p = path.resolve(p);
  fs.unlink(p, (error) =>
    console.log(error?.message || `(${p}) has been deleted successfully`)
  );
};

deleteFile("./file.txt");
///////////////////////////////////////////////////////////

console.log("---------------------------------------------------------------");

//11. Write a function that creates a folder synchronously.
const createFolderSync = (p) => {
  try {
    fs.mkdirSync(p, { recursive: true });
    console.log(`(${p}) has been created Successfully`);
  } catch (err) {
    console.log(err);
  }
};

createFolderSync("ExampleDir");
///////////////////////////////////////////////////////////

console.log("---------------------------------------------------------------");

//12. Create an event emitter that listens for a "start" event and logs a welcome message.
event.on("start", () => {
  console.log("Welcome event triggered!");
});

event.emit("start");
///////////////////////////////////////////////////////////

console.log("---------------------------------------------------------------");

//13. Emit a custom "login" event with a username parameter.
event.once("login", (username) => console.log(`User logged in: ${username}`));

event.emit("login", "Ahmed");
///////////////////////////////////////////////////////////

console.log("---------------------------------------------------------------");

//14. Read a file synchronously and log its contents.
const readFile = (p) => {
  try {
    if (!path.isAbsolute(p)) p = path.resolve(p);
    if (!fs.existsSync(p)) throw new Error(`(${p}) not found`);

    const result = fs.readFileSync(p, { encoding: "utf-8" });

    console.log({ content: result });
  } catch (e) {
    console.error("Error => ", e.message);
  }
};

readFile("./text.txt");
///////////////////////////////////////////////////////////

console.log("---------------------------------------------------------------");

//15. Write asynchronously to a file.
const writeFileAsync = async (p, str = "") => {
  try {
    if (!path.isAbsolute(p)) p = path.resolve(p);
    if (!fs.existsSync(p)) throw new Error(`(${p}) not found`);

    await fsPromices.writeFile(p, str, { encoding: "utf-8", flag: "a" });

    console.log(`content has been wrote successfully `);
  } catch (e) {
    console.error(`error: ${e.message}`);
  }
};

writeFileAsync("./text.txt", " Eslam ");
///////////////////////////////////////////////////////////

console.log("---------------------------------------------------------------");

//16. Check if a directory exists.
const checkPath = (p) => {
  if (!path.isAbsolute(p)) p = path.resolve(p);
  if (fs.existsSync(p)) console.log("file exist");
  else console.log("file doesn't exsist");
};

checkPath("./text.txt");
///////////////////////////////////////////////////////////

console.log("---------------------------------------------------------------");

//17. Write a function that returns the OS platform and CPU architecture.
const printOSInfo = () => {
  return { Platform: os.platform(), Arch: os.arch() };
};

console.log(printOSInfo());
///////////////////////////////////////////////////////////

console.log("---------------------------------------------------------------");
