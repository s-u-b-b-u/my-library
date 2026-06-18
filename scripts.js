const myLibrary = [];

// DOM containers

const form = document.querySelector('form');
const titleInput = document.querySelector('#title');
const authorInput = document.querySelector('#author');
const pagesInput = document.querySelector('#pages');

const addBookButton = document.querySelector('.js-add-book');

const dialogBox = document.querySelector('.dialog-box');
const openDialogButton = document.querySelector('.open-dialog');
const closeDialogButtons = document.querySelectorAll('.close-dialog');

// Book constructor 

function Book(title, author, pages) {
    this.id = crypto.randomUUID(),
    this.title = title,
    this.author = author,
    this.pages = pages
}


function addBookToLibrary(event) {

    const title = titleInput.value;
    const author = authorInput.value;
    const pages = pagesInput.value;

    myLibrary.push(new Book(title, author, pages));

    console.log(myLibrary)
}

// stop form submit default behaviour

form.addEventListener('submit', (event) => {
    event.preventDefault();
})


addBookButton.addEventListener('click', addBookToLibrary)

openDialogButton.addEventListener('click', (event) => {
    dialogBox.showModal();
})

closeDialogButtons.forEach((button)=> {
    button.addEventListener('click', (event) => {
        dialogBox.close();
    })
})
