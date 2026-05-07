// filterEvenNumbers

const filterEvenNumbers = (array: number[]): number[] => {
  return array.filter((num) => num % 2 === 0);
};
filterEvenNumbers([1, 2, 3, 4, 5, 6]);

// reverseString
const reverseString = (str: string) => {
  return str.split("").reverse().join("");
};

reverseString("typescript");

// checkType
type StringOrNumber = string | number;

const checkType = (input: StringOrNumber): string => {
  if (typeof input === "string") {
    return "String";
  } else {
    return "Number";
  }
};

checkType("Hello");

// getProperty
function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

const user = { id: 1, name: "John Doe", age: 21 };
getProperty(user, "name");

// toggleReadStatus

interface IBook {
  title: string;
  author: string;
  publishedYear: number;
}

const toggleReadStatus = (book: IBook) => {
  return {
    ...book,
    isRead: true,
  };
};

const myBook = {
  title: "TypeScript Guide",
  author: "Jane Doe",
  publishedYear: 2024,
};
toggleReadStatus(myBook);

// getDetails
class Person {
  name: string;
  age: number;
  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }
}
class Student extends Person {
  grade: string;

  constructor(name: string, age: number, grade: string) {
    super(name, age);
    this.grade = grade;
  }

  getDetails(): string {
    return `Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}`;
  }
}

const student = new Student("Alice", 20, "A");
student.getDetails();

// getIntersection
const getIntersection = (arr1: number[], arr2: number[]): number[] => {
  return arr1.filter((item) => arr2.includes(item));
};

getIntersection([1, 2, 3, 4, 5], [3, 4, 5, 6, 7]);
