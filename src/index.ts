class User {
  public id: number;
  public name: string;
  public email: string;
  private password: string;
  public phone: string;
  private age!: number;

  // ✅ Aggregation
  public notebooks: NoteBook[] = [];

  constructor(
    id: number,
    name: string,
    email: string,
    password: string,
    phone: string,
    age: number
  ) {
    this.id = id;
    this.name = name;
    this.email = email;
    this.password = password;
    this.phone = phone;

    this.setAge(age);
  }

  public setAge(age: number): void {
    if (age >= 18 && age <= 60) {
      this.age = age;
    } else {
      throw new Error("Age must be between 18 and 60");
    }
  }

  public getAge(): number {
    return this.age;
  }

  public addNotebook(notebook: NoteBook): void {
    this.notebooks.push(notebook);
  }

  public removeNotebook(notebook: NoteBook): void {
    this.notebooks = this.notebooks.filter(nb => nb !== notebook);
  }

  public displayInfo(): void {
    console.log(`
ID: ${this.id}
Name: ${this.name}
Email: ${this.email}
Phone: ${this.phone}
Age: ${this.age}
Notebooks Count: ${this.notebooks.length}
    `);
  }
}



class Admin extends User {
  
  constructor(
    id: number,
    name: string,
    email: string,
    password: string,
    phone: string,
    age: number
  ) {
    super(id, name, email, password, phone, age);
  }

  
  public manageNotes(): void {
    console.log("Admin is managing notes");
  }
}


class Note {
  public id: number;
  public title: string;
  public content: string;
  public userId: number; 

  constructor(
    id: number,
    title: string,
    content: string,
    userId: number
  ) {
    this.id = id;
    this.title = title;
    this.content = content;
    this.userId = userId;
  }

  // preview method
  public preview(): string {
    return this.content.substring(0, 20) + "...";
  }
}
const user1 = new User(1, "Sally", "sally@mail.com", "123", "0100", 25);

const note1 = new Note(
  1,
  "My Note",
  "Don't give up, keep going",
  user1.id 
);

console.log(note1.userId); 



class NoteBook {
  private notes: Note[] = []; 

  // add note
  public addNote(note: Note): void {
    this.notes.push(note);
    console.log("Note added successfully");
  }

  // remove note by id
  public removeNote(noteId: number): void {
    this.notes = this.notes.filter(note => note.id !== noteId);
    console.log("Note removed successfully");
  }

 
  public displayNotes(): void {
    this.notes.forEach(note => {
      console.log(note.preview());
    });
  }
}


class Storage<T> {
  private items: T[] = [];

  // add item
  public addItem(item: T): void {
    this.items.push(item);
  }

  // remove item
  public removeItem(item: T): void {
    this.items = this.items.filter(i => i !== item);
  }

  // get all items
  public getAllItems(): T[] {
    return this.items;
  }
}
//Ex
const numberStorage = new Storage<number>();

numberStorage.addItem(10);
numberStorage.addItem(20);

console.log(numberStorage.getAllItems());







//PaetB

// 1. USER class
// - id: number
// - name: string
// - email: string
// - password: string
// - phone: string
// - age: number
// Methods:
// + displayInfo()
// + setAge()
// + getAge()
// + addNotebook()
// + removeNotebook()
// 2. ADMIN CLASS (Inheritance)
// Admin extends User
// Methods:
// + manageNotes()
// 3. NOTE CLASS- id: number- title: string- content: string- userId: number
// Methods:
// + preview()
// 4. NOTEBOOK CLASS (Composition)- notes: Note[]
// Methods:
// + addNote()
// + removeNote()
// + displayNotes()
// 5. STORAGE<T> (Generics)- items: T[]
// Methods:
// + addItem()
// + removeItem()
// + getAllItems()
// RELATIONSHIPS:- Inheritance: Admin → User- Composition: NoteBook ♦ Note- Aggregation: User 
//  NoteBook- Association: Note → User (userId)
// UML SUMMARY (TEXT)
// User 
//  Admin
// User 
//  NoteBook ♦ Note
// Note → User
// Storage<T> (standalone)
