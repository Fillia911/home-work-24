const books = [
  {
    id: 1,

    title: 'JavaScript для початківців',

    author: 'Іван Петренко',

    year: 2021,

    description:
      'Книга знайомить з основами JavaScript та пояснює ключові поняття простою мовою.',
  },

  {
    id: 2,

    title: 'Сучасний JavaScript',

    author: 'Олена Коваль',

    year: 2020,

    description:
      'Посібник з сучасних можливостей JavaScript та прикладів їх використання.',
  },

  {
    id: 3,

    title: 'Веб-розробка з нуля',

    author: 'Андрій Мельник',

    year: 2019,

    description:
      'Книга про створення веб-застосунків з використанням HTML, CSS та JavaScript.',
  },
];

const root = document.querySelector('#root');

// section
const section = document.createElement('section');
section.classList.add('library');

// conatiner
const booksSectionContainer = document.createElement('div');
booksSectionContainer.classList.add('container');

// heading
const heading = document.createElement('h1');
heading.classList.add('heading');
heading.textContent = 'Список книг';

// columns
const columns = document.createElement('div');
columns.classList.add('columns');

// left column
const leftColumn = document.createElement('div');
leftColumn.classList.add('columns__column', 'columns__column--left');

// right column
const rightColumn = document.createElement('div');
rightColumn.textContent = 'Right column';
rightColumn.classList.add('columns__column', 'columns__column--right');

// books list
const booksList = document.createElement('ul');
const LIST_CLASS = 'books-list';
booksList.classList.add(LIST_CLASS);

// books list markup
const booksMarkup = books
  .map(
    ({ title }) => `
  <li class="${LIST_CLASS}__item">
    <strong class="${LIST_CLASS}__title">${title}</strong>
    <button class="${LIST_CLASS}__button" type="button">View Details</button>
  </li>
`
  )
  .join('');
booksList.innerHTML = booksMarkup;

leftColumn.append(booksList);
columns.append(leftColumn, rightColumn);
booksSectionContainer.append(heading, columns);
section.append(booksSectionContainer);
root.append(section);