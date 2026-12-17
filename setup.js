// Run inside mongosh: load("setup.js")
const library = db.getSiblingDB("library");
library.books.drop();
library.members.drop();
library.books.insertMany([
  {
    "title": "Python Basics",
    "author": "Anita Rao",
    "category": "Programming",
    "price": 450,
    "available": true
  },
  {
    "title": "Java in Practice",
    "author": "Karthik S",
    "category": "Programming",
    "price": 550,
    "available": true
  },
  {
    "title": "Web Design Start",
    "author": "Meena K",
    "category": "Web",
    "price": 380,
    "available": false
  },
  {
    "title": "Database Notes",
    "author": "Ravi Kumar",
    "category": "Database",
    "price": 420,
    "available": true
  },
  {
    "title": "MongoDB Guide",
    "author": "Priya N",
    "category": "Database",
    "price": 600,
    "available": true
  },
  {
    "title": "Networks Made Easy",
    "author": "Suresh B",
    "category": "Networking",
    "price": 350,
    "available": false
  },
  {
    "title": "JavaScript Steps",
    "author": "Divya M",
    "category": "Web",
    "price": 500,
    "available": true
  },
  {
    "title": "Data Structures",
    "author": "Arun P",
    "category": "Programming",
    "price": 650,
    "available": false
  },
  {
    "title": "Linux Handbook",
    "author": "Farah A",
    "category": "Systems",
    "price": 300,
    "available": true
  },
  {
    "title": "Cloud Primer",
    "author": "Joseph T",
    "category": "Cloud",
    "price": 700,
    "available": true
  }
]);
library.members.insertMany([
  {
    "name": "Asha",
    "department": "CSE",
    "booksTaken": 2
  },
  {
    "name": "Bala",
    "department": "IT",
    "booksTaken": 0
  },
  {
    "name": "Charan",
    "department": "ECE",
    "booksTaken": 1
  },
  {
    "name": "Deepa",
    "department": "CSE",
    "booksTaken": 3
  },
  {
    "name": "Elango",
    "department": "IT",
    "booksTaken": 1
  }
]);
print("Books: " + library.books.countDocuments() + ", Members: " + library.members.countDocuments());
