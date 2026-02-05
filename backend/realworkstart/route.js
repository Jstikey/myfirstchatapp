const path = require("path");
const fs = require("fs");
const http = require("http");
const EventEmitter = require("events");
const normalizePath = path.normalize("user/document/../projects/.//");
// console.log(normalizePath);

const dataFolder = path.join(__dirname, "data");

// function delayTime(time) {
//   return new Promise((resolve) => setTimeout(resolve, time));
// }

// function somedelayfunc(time) {
//   return new Promise((resolve, reject) => {
//     if (resolve) return setTimeout(resolve, time);
//     if (reject) return setTimeout(reject, time);
//   });
// }

// const emitter = new EventEmitter();

// emitter.on("start", (name) => {
//   console.log(`Hello ${name}`);
// });

// emitter.emit("start", "joshua");

// class MyCustomEmiiter extends EventEmitter {
//   constructor() {
//     super();
//     this.greeting = "hello  ";
//   }

//   greet(name) {
//     this.emit("greeting", `${this.greeting}, ${name}`);
//   }
// }

// const mycustomer = new MyCustomEmiiter();

// mycustomer.on("greeting", (input) => {
//   console.log("Greeting event", input);
// });

// mycustomer.greet("joshua");

const userObject = {};

class PermissionCustomEmiiter extends EventEmitter {
  constructor(event, customFunc) {
    super();
    (this.event = event), (this.customFunc = customFunc);
  }

  registerEvent() {
    this.on(this.event, (...arg) => {
      this.customFunc(...arg);
    });
  }

  emitEvent(...arg) {
    this.emit(this.event, ...arg);
  }
}

const permissionChecker = (name, age, classlevel) => {
  if (age > 20) {
    console.log(
      `!!!Hello ${name} welcome to class ${classlevel} promps night. your permission is granted`
    );
  } else {
    console.log(
      `!!!hello ${name} you are in class ${classlevel} and it is below class `
    );
  }
};

const grantUserPermission = new PermissionCustomEmiiter(
  "permissionChecer",
  permissionChecker
);

grantUserPermission.registerEvent();
grantUserPermission.emitEvent("joshua", 3, 5);
