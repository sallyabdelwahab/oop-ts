"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class User {
    id;
    name;
    email;
    password;
    phone;
    age;
    constructor(id, name, email, password, phone, age) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.password = password;
        this.phone = phone;
        this.setAge(age);
    }
    // setter for age with validation
    setAge(age) {
        if (age >= 18 && age <= 60) {
            this.age = age;
        }
        else {
            throw new Error("Age must be between 18 and 60");
        }
    }
    getAge() {
        return this.age;
    }
    // display method
    displayInfo() {
        console.log(`
      ID: ${this.id}
      Name: ${this.name}
      Email: ${this.email}
      Phone: ${this.phone}
      Age: ${this.age}
    `);
    }
}
//EX
// const user1 = new User(
//   1,
//   "Sally",
//   "sally@gmail.com",
//   "123456",
//   "01000000000",
//   23
// );
// user1.displayInfo();
class Admin extends User {
    constructor(id, name, email, password, phone, age) {
        super(id, name, email, password, phone, age);
    }
    manageNotes() {
        console.log("Admin is managing notes...");
    }
}
class Note {
    id;
    title;
    content;
    userId;
    constructor(id, title, content, userId) {
        this.id = id;
        this.title = title;
        this.content = content;
        this.userId = userId;
    }
    // preview method
    preview() {
        return this.content.substring(0, 20) + "...";
    }
}
//# sourceMappingURL=index.js.map