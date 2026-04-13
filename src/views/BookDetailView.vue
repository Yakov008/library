<template>
  <BookDetail :book="book" />
</template>

<script>
import BookDetail from '../components/BookDetail.vue'
import { useBooksStore } from '../store/booksStore'

export default {
  name: 'BookDetailView',
  components: {
    BookDetail,
  },
  props: {
    id: {
      type: String,
      required: true,
    },
  },
  data() {
    return {
      store: useBooksStore(),
    }
  },
  computed: {
    book() {
      return this.store.getBookById(this.id)
    },
  },
}
</script>
