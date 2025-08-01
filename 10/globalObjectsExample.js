console.log("Current directory:", __dirname);

console.log("Current file name:", __filename);

setTimeout(() => {
  console.log("Hello after 2 seconds!");
}, 2000);

console.log("Process ID:", process.pid);
console.log("Node version:", process.version);
console.log("Platform:", process.platform);

global.myAppName = "NodeJS !! Global Demo";

function showAppName() {
  console.log("App Name from global object:", global.myAppName);
}

showAppName();