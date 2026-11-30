/*
Create a JavaScript program that stores student information, filters students based on their marks, and displays the names of students who passed.
Requirements
1. Create an array called students containing at least five student objects.
2. Each student object must have two properties: name and marks.
3. Use an arrow function with filter() to select students who scored 50 or more.
4. Use map() to extract the names of the selected students.
5. Print the final list of names using console.log().
*/

const students = [
    {
        name : 'Priyanka',
        Marks : 99,
        Subject : 'CONUM',
    },
    {
        name : 'Sneha',
        Marks : 26,
        Subject : 'CONUM',
    },
    {
        name : 'Sachet',
        Marks : 76,
        Subject : 'CONUM',
    },
    {
        name : 'Vinit',
        Marks : 78,
        Subject : 'CONUM',
    },
    {
        name : 'Hetvi',
        Marks : 36,
        Subject : 'CONUM',
    }
];

const scholars = students.filter( 
    students => students.Marks >= 50
);

const studentInfo = scholars.map(
    students => students.name
);

console.log(studentInfo);