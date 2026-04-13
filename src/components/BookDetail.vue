<template>
  <section class="book-detail">
    <template v-if="book">
      <h1>Детали книги</h1>
      <p><strong>ID:</strong> {{ book.id }}</p>
      <p><strong>Название книги:</strong> {{ book.title }}</p>
      <p><strong>Автор:</strong> {{ book.author }}</p>
      <p><strong>Категория:</strong> {{ book.category }}</p>
      <p><strong>Описание:</strong> {{ book.description }}</p>
    </template>

    <template v-else>
      <h1>Книга не найдена</h1>
      <p>Возможно, она была удалена или такой идентификатор отсутствует.</p>
    </template>

    <router-link to="/books" class="back-link">← Вернуться к списку книг</router-link>
  </section>
</template>

<script>
export default {
  name: 'BookDetail',
  props: {
    book: {
      type: Object,
      default: null,
    },
  },
}
</script>

<style scoped>
.book-detail {
  max-width: 760px;
}

.book-detail h1 {
  margin-bottom: 16px;
  color: #2c3e50;
}

.book-detail p {
  margin: 10px 0;
  line-height: 1.55;
}

.back-link {
  display: inline-block;
  margin-top: 18px;
  color: #13b38b;
  text-decoration: none;
  font-weight: 600;
}

.back-link:hover {
  text-decoration: underline;
}
</style>
