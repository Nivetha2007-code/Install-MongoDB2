# Queries

Run `use library` first.

## 1. Find all books
```js
db.books.find()
```
Shows all books.

**Expected result:** 10 documents

![Query 1](screenshots/query-1.png)

## 2. Filter by category
```js
db.books.find({ category: "Programming" })
```
Shows only Programming books.

**Expected result:** 3 books: Python Basics, Java in Practice, Data Structures

![Query 2](screenshots/query-2.png)

## 3. Sort by price
```js
db.books.find().sort({ price: -1 })
```
Lists books from highest to lowest price.

**Expected result:** Cloud Primer (700) first, Linux Handbook (300) last

![Query 3](screenshots/query-3.png)

## 4. Update one
```js
db.books.updateOne({ title: "Web Design Start" }, { $set: { available: true } })
```
Marks one book as available.

**Expected result:** matchedCount: 1, modifiedCount: 1

![Query 4](screenshots/query-4.png)

## 5. Delete one
```js
db.members.deleteOne({ name: "Bala" })
```
Removes one member.

**Expected result:** deletedCount: 1

![Query 5](screenshots/query-5.png)
