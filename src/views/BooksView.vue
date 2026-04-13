<template>
  <section>
    <div class="toolbar">
      <label class="search-block">
        <span>Название</span>
        <input v-model.trim="searchText" type="text" placeholder="Введите название" />
      </label>

      <CategoryFilter v-model="selectedCategory" :categories="categories" />

      <button class="add-button" @click="toggleForm">
        {{ showAddForm ? 'Скрыть форму' : 'Добавить книгу' }}
      </button>
    </div>

    <AddBook
      v-if="showAddForm"
      :categories="categories"
      @add-book="handleAddBook"
      @cancel="showAddForm = false"
    />

    <p v-if="successMessage" class="success-message">{{ successMessage }}</p>

    <BookList :books="filteredBooks" />
  </section>
</template>

<script>
import AddBook from '../components/AddBook.vue'
import BookList from '../components/BookList.vue'
import CategoryFilter from '../components/CategoryFilter.vue'
import { useBooksStore } from '../store/booksStore'

export default {
  name: 'BooksView',
  components: {
    AddBook,
    BookList,
    CategoryFilter,
  },
  data() {
    return {
      searchText: '',
      selectedCategory: '',
      showAddForm: false,
      successMessage: '',
      store: useBooksStore(),
    }
  },
  computed: {
    categories() {
      return this.store.getCategories()
    },
    filteredBooks() {
      return this.store.state.books.filter((book) => {
        const matchesCategory = this.selectedCategory
          ? book.category === this.selectedCategory
          : true

        const matchesSearch = this.searchText
          ? book.title.toLowerCase().includes(this.searchText.toLowerCase())
          : true

        return matchesCategory && matchesSearch
      })
    },
  },
  methods: {
    toggleForm() {
      this.showAddForm = !this.showAddForm
      this.successMessage = ''
    },
    handleAddBook(bookData) {
      this.store.addBook(bookData)
      this.showAddForm = false
      this.successMessage = 'Книга успешно добавлена в библиотеку.'
    },
  },
}
</script>

<style scoped>
.toolbar {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: end;
}

.search-block {
  display: grid;
  gap: 6px;
  min-width: 240px;
  color: #395161;
  font-weight: 600;
}

.search-block input {
  padding: 10px 12px;
  border: 1px solid #cfdde3;
  border-radius: 6px;
  font-size: 14px;
}

.add-button {
  padding: 10px 14px;
  border: 1px solid #13b38b;
  border-radius: 6px;
  background: #13b38b;
  color: white;
  cursor: pointer;
}

.success-message {
  margin: 16px 0 8px;
  color: #16815f;
  font-weight: 600;
}
</style>
