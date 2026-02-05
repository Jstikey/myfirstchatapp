// const path = require("path");
// const Eventemitter = require("events");

// const myEventEmitter = new Eventemitter();

// myEventEmitter.on("greet", (name) => {
//   console.log(`hello ${name}`);
// });

// myEventEmitter.emit("greet", "joshua george");

// class myCustomEmitter extends Eventemitter {
//   constructor() {
//     super();
//     this.greeting = "hello";
//   }

//   greet(name) {
//     this.emit("greeting", `${this.greeting}, ${name}`);
//   }
// }

// OBJECT ORIENTED PROGRAMMING
// const book1 = {
//   title: "Book One",
//   author: "John Doe",
//   year: "2013",
//   getSummary() {
//     return `${this.title} is written by ${this.author} in the year ${this.year}`;
//   },
// };

// CONSTURCTOR JAVASCRIPT

function Book(title, author, year) {
  (this.title = title), (this.author = author), (this.year = year);
}

Book.prototype.getSummary = function () {
  return `${this.author} is the author of the book ${this.title} and it was written in the year ${this.year}`;
};

Book.prototype.getAge = function () {
  const fullYear = new Date(this.year);
  return ``;
};
const book1 = new Book("book 1", "joshua", "1993");
const book2 = new Book("book 2", "ruth", "1994");

function Magazine(title, author, year, month) {
  Book.call(this, title, author, year);

  this.month = month;
}

Magazine.prototype = Object.create(Book.prototype);

const mag1 = new Magazine("nagazie jornal", "ameh shedy", "2015", "january");

// console.log(mag1.getSummary());

// ANOTHER SYNTAX FOR INSTANTIATING A PROTOTYPE CONSTRUTOR
const bookProtos = {
  getSummary: function () {
    return `${this.author} is the author of the book ${this.title} and it was written in the year ${this.year}`;
  },

  getAge: function () {
    const Age = new Date().getFullYear() - this.year;
    return ` ${this.author} is ${this.year} years old`;
  },
};

const book1s = Object.create(bookProtos, {
  title: { value: "new book" },
  author: { value: "joshua george" },
  year: { value: "1994" },
});

// console.log(book1s.getSummary());

//CLASSES

class Books {
  constructor(title, author, year) {
    this.title = title;
    this.author = author;
    this.year = year;
  }

  getSummary() {
    return `${this}`;
  }

  static getFullNovel() {
    console.log("this is not a instantaniou message for all users to see");
  }
}

class Magazines extends Books {
  constructor(title, author, year, month) {
    super(title, author, year);
    this.month = month;
  }
}

const magesize1 = new Magazine("mag oneone", "jon Boe", "2023", "1874");
const book4 = new Books("Book one", "Jane Doe", "1994");

Books.getFullNovel();

class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  getName = () => {
    return `my name is ${this.name} and i am ${this.age} years old`;
  };
}

const person1 = new Person("joshua", 19);

console.log(person1.getName());
