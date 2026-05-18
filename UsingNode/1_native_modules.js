/* 
Features to File acces, Networking, 

it allows you to access and reqwrite the code in local serveres or in this case own computer

/**
 * File System = module to interact with file ssytem
 */


const fs = require("fs"); //taking the module

// fs.writeFile("message.txt", "Hello from  NodeJS", (err) => {
//     if(err) throw err;
//     console.log("The file has been saved;")
// } )// file, message or data and call back
/**
 *MINGW64 ~/OneDrive/Desktop/Web developmetn projects/Backend Development Basics/UsingNode (main)
$ node 1_native_modules.js 
The file has been saved;

 */

fs.readFile("./message.txt", "utf8",(err, data)=> {
    if(err) throw err;
    console.log(data);
});
// as no encoding is given raw buffer is returned or we specify it



