// Recupera dados do localStorage
let books = JSON.parse(localStorage.getItem("books")) || [];

// Função para exibir livros
function renderBooks() {
  const bookList = document.getElementById("book-list");
  bookList.innerHTML = "";

  books.forEach((book, index) => {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${book.title}</td>
      <td>${book.author}</td>
      <td>${book.year}</td>
      <td><button class="delete-btn" onclick="deleteBook(${index})">Excluir</button></td>
    `;

    bookList.appendChild(row);
  });
}

// Função para adicionar livro
document.getElementById("book-form").addEventListener("submit", function (e) {
  e.preventDefault();

  const title = document.getElementById("title").value;
  const author = document.getElementById("author").value;
  const year = document.getElementById("year").value;

  books.push({ title, author, year });

  localStorage.setItem("books", JSON.stringify(books));
  renderBooks();

  this.reset();
});

// Função para excluir livro
function deleteBook(index) {
  books.splice(index, 1);
  localStorage.setItem("books", JSON.stringify(books));
  renderBooks();
}

// Inicializar lista
renderBooks();
