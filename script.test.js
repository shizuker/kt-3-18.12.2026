const test = require('node:test');
const assert = require('node:assert/strict');
const { Book, EBook } = require('./script');

test('Book constructor', () => {
    const book = new Book('Герой нашего времени', 'Лермонтов');
    assert.equal(book.title, 'Герой нашего времени');
    assert.equal(book.author, 'Лермонтов');
});

test('Book getInfo', () => {
    const book = new Book('Мцыри', 'Лермонтов');
    assert.equal(book.getInfo(), 'Мцыри - Лермонтов');
});

test('Book changeTitle', () => {
    const book = new Book('Мцыри', 'Лермонтов');
    book.changeTitle('Демон');
    assert.equal(book.title, 'Демон');
    assert.equal(book.getInfo(), 'Демон - Лермонтов');
});

test('EBook inheritance', () => {
    const book = new EBook('Дубровский', 'Пушкин', 'pdf');
    assert.ok(book instanceof Book);
    assert.equal(book.title, 'Дубровский');
    assert.equal(book.author, 'Пушкин');
    assert.equal(book.format, 'pdf');
    assert.equal(book.getInfo(), 'Дубровский - Пушкин');
});

test('EBook getFileName', () => {
    const book = new EBook('Дубровский', 'Пушкин', 'epub');
    assert.equal(book.getFileName(), 'Дубровский.epub');
});

test('EBook changeTitle', () => {
    const book = new EBook('Дубровский', 'Пушкин', 'pdf');
    book.changeTitle('Метель');
    assert.equal(book.getInfo(), 'Метель - Пушкин');
    assert.equal(book.getFileName(), 'Метель.pdf');
});
