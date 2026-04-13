<template>
  <article class="book-card">
    <h3>{{ book.title }}</h3>
    <p><strong>Автор:</strong> {{ book.author }}</p>
    <p><strong>Категория:</strong> {{ book.category }}</p>
    <p class="book-description">{{ shortDescription }}</p>

    <router-link :to="`/books/${book.id}`" class="details-link">
      Подробнее
    </router-link>
  </article>
</template>

<script>
export default {
  name: 'BookItem',
  props: {
    book: {
      type: Object,
      required: true,
    },
  },
  computed: {
    shortDescription() {
      if (this.book.description.length <= 110) {
        return this.book.description
      }
      return `${this.book.description.slice(0, 110)}...`
    },
  },
}
</script>

<style scoped>
.book-card {
  padding: 14px;
  border: 1px solid #dbe5e8;
  border-radius: 8px;
  background: #ffffff;
  margin-bottom: 12px;
}

.book-card h3 {
  margin: 0 0 10px;
  color: #2c3e50;
}

.book-card p {
  margin: 6px 0;
}

.book-description {
  color: #556b78;
}

.details-link {
  display: inline-block;
  margin-top: 8px;
  color: #13b38b;
  text-decoration: none;
  font-weight: 600;
}

.details-link:hover {
  text-decoration: underline;
}
</style>
