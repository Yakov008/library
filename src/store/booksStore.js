import { reactive } from 'vue'

const STORAGE_KEY = 'book-library-books'

const defaultBooks = [
  {
    id: '1',
    title: 'Vue.js для начинающих',
    author: 'Иван Петров',
    category: 'Программирование',
    description: 'Практическое введение в основы Vue.js: компоненты, директивы, маршрутизация и работа с формами.',
  },
  {
    id: '2',
    title: 'JavaScript: Полное руководство',
    author: 'Мария Смирнова',
    category: 'Программирование',
    description: 'Книга по современному JavaScript: синтаксис, DOM, асинхронность, модули и полезные примеры.',
  },
  {
    id: '3',
    title: 'Романтика в книгах',
    author: 'Анна Волкова',
    category: 'Художественная литература',
    description: 'Сборник историй о любви, дружбе и сложном выборе, написанный лёгким и понятным языком.',
  },
  {
    id: '4',
    title: 'Мир научных открытий',
    author: 'Олег Миронов',
    category: 'Научно-популярная',
    description: 'О космосе, физике, биологии и самых интересных научных открытиях последних столетий.',
  },
]

function safelyReadBooks() {
  if (typeof window === 'undefined') {
    return [...defaultBooks]
  }

  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (!saved) {
      return [...defaultBooks]
    }

    const parsed = JSON.parse(saved)
    return Array.isArray(parsed) && parsed.length ? parsed : [...defaultBooks]
  } catch (error) {
    return [...defaultBooks]
  }
}

const initialBooks = safelyReadBooks()
const maxId = initialBooks.reduce((currentMax, book) => {
  const numericId = Number(book.id)
  return Number.isFinite(numericId) ? Math.max(currentMax, numericId) : currentMax
}, 0)

const state = reactive({
  books: initialBooks,
  nextId: maxId + 1,
})

function saveBooks() {
  if (typeof window === 'undefined') {
    return
  }

  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state.books))
}

function addBook(bookData) {
  const newBook = {
    id: String(state.nextId),
    title: bookData.title.trim(),
    author: bookData.author.trim(),
    category: bookData.category,
    description: bookData.description.trim(),
  }

  state.nextId += 1
  state.books.unshift(newBook)
  saveBooks()
  return newBook
}

function getBookById(id) {
  return state.books.find((book) => String(book.id) === String(id)) || null
}

function getCategories() {
  return [...new Set(state.books.map((book) => book.category))].sort((a, b) => a.localeCompare(b, 'ru'))
}

export function useBooksStore() {
  return {
    state,
    addBook,
    getBookById,
    getCategories,
  }
}
