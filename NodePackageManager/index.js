// Node package Manager -- NPM 
// libraries created by people worldwide

/**
 * INGW64 ~/OneDrive/Desktop/Web developmetn projects/Backend Development Basics/NodePackageManager (main)
$ npm init
This utility will walk you through creating a package.json file.
It only covers the most common items, and tries to guess sensible defaults.

See `npm help init` for definitive documentation on these fields and exactly what they do.

Use `npm install <pkg>` afterwards to install a package and save it as a dependency in the package.json file.

Press ^C at any time to quit.
package name: (nodepackagemanager) learning-npm
version: (1.0.0) 
description: I'm learning nopm
entry point: (index.js) 
test command: 
git repository: 
keywords: 
author: DigitalDetectiv
license: (ISC) 
type: (commonjs) 
About to write to C:\Users\HP\OneDrive\Desktop\Web developmetn projects\Backend Development Basics\NodePackageManager\package.json:

{
  "name": "learning-npm",
  "version": "1.0.0",
  "description": "I'm learning nopm",
  "main": "index.js",
  "scripts": {
    "test": "echo \"Error: no test specified\" && exit 1"
  },
  "author": "DigitalDetectiv",
  "license": "ISC",
  "type": "commonjs"
}


Is this OK? (yes) y

this open and help us create our configuration file whic is 
 
package.json               https://www.npmjs.com/

 */

//sillyname generator to learn

//instal using 
        // npm i sillyname or npm install sillyname jkljvjkljc jkljk  nameofthepackage



        // here it is the dependencies
// NOTE - this project "LEARNING-NPM" depends on these pacakges "SILLYNAME"
// import superheroes from "superheroes";
// const name  = superheroes.random();

/////* var generateName = require("sillyname");*/

// import xxx from "sillyname";
import generateName from "sillyname"

var sillyName = generateName();

console.log(`My name is ${sillyName}.`);


import {randomSuperhero} from "superheroes"
const name = randomSuperhero();

console.log(`My name is ${name}`);

