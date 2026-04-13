<template>
  <section>
    <h2>Список книг</h2>

    <p v-if="!books.length" class="empty-state">
      По выбранным параметрам книг не найдено.
    </p>

    <BookItem
      v-for="book in books"
      :key="book.id"
      :book="book"
    />
  </section>
</template>

<script>
import BookItem from './BookItem.vue'

export default {
  name: 'BookList',
  components: {
    BookItem,
  },
  props: {
    books: {
      type: Array,
      required: true,
    },
  },
}
</script>

<style scoped>
h2 {
  margin: 18px 0 14px;
  color: #2c3e50;
}

.empty-state {
  padding: 14px;
  border-radius: 8px;
  background: #f6fbf9;
  color: #546a77;
}
</style>
