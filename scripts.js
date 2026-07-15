let myLibrary = [
];

// DOM containers

const form = document.querySelector('form');
const titleInput = document.querySelector('#title');
const authorInput = document.querySelector('#author');
const pagesInput = document.querySelector('#pages');

const addBookButton = document.querySelector('.js-add-book');

const dialogBox = document.querySelector('.dialog-box');
const openDialogButton = document.querySelector('.open-dialog');
const closeDialogButtons = document.querySelectorAll('.close-dialog');

const bookCardDisplayContainer = document.querySelector('.js-books-shelf');

// Book constructor

function Book(title, author, pages) {
    this.id = crypto.randomUUID();
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.isRead = false;
}

// prototypes

Book.prototype.toggleReadStatus =  function() {
    this.isRead = !this.isRead;
}


myLibrary.push(new Book("Until Love Sets us Apart", "Adithya R. Nighhot", 199));
myLibrary.push(new Book("The Deal", "Elle Kennedy",278));
myLibrary.push(new Book("Half Girlfriend", "Chethan Bhagath", 400));

function addBookToLibrary() {

    const title = titleInput.value;
    const author = authorInput.value;
    const pages = Number(pagesInput.value);

    myLibrary.push(new Book(title, author, pages));
    
}


render();

//---------------------------- Listeners ------------------------------

// stop form submit default behaviour

form.addEventListener('submit', (event) => {
    event.preventDefault();
})

addBookButton.addEventListener('click', (event)=> {
    addBookToLibrary();
    form.reset();
    render();
})
openDialogButton.addEventListener('click', () => {
    dialogBox.showModal();
})

closeDialogButtons.forEach((button)=> {
    button.addEventListener('click', () => {
        dialogBox.close();
        form.reset();
    })
})


// event bubbling , event delegation

// instead attaching listeners to every remove button we used attached a listener to the parent
// and bubbled the event upwards until it reaches the parent. 

bookCardDisplayContainer.addEventListener('click' ,(event)=> {
    const button = event.target.closest('.js-remove-book');
  
    // Guard clause: if the click wasn't inside an .js-remove-book, ignore it
    if (!button) return;
    
    myLibrary = myLibrary.
        filter((book) => book.id !== button.dataset.bookId);    
    render();
})


bookCardDisplayContainer.addEventListener('click', (event) => {
    const button = event.target.closest('.js-read-status');

    if (!button) return;

    myLibrary.forEach((book) => {
        if (book.id === button.dataset.bookId) {
            book.toggleReadStatus();
            button.textContent = (book.isRead)? "Unread" : "Read";
        }
    })
})





// -----------------------------------  functions -----------------

function render() {
    let booksCardHTML = ``;
    myLibrary.forEach((book) => {
        booksCardHTML += `
        <div class="book-card">
            <div class="card-content">
                <div class="title">${book.title}</div>
                <div class="author">${book.author}</div>
                <div class="pages">${book.pages} pages</div>
            </div>
            <div class="actions">
                <button data-book-id= "${book.id}" class="remove-book js-remove-book">Remove</button>
                <button 
                    class="read-status js-read-status" 
                    data-book-id="${book.id}" 
                    data-is-read="${book.isRead}"
                    >Read</button>
            </div>
        </div>
        `
    })
    
    bookCardDisplayContainer.innerHTML = booksCardHTML; 
}


