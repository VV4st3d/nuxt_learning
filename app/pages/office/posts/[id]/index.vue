<script setup lang="ts">
import type { Post } from "~/repository/posts";
const { post } = defineProps<{ post: Post }>();

</script>

<template>
  <div class="control_methods">
    <NuxtLink style="color: darkorange" :to="`/office/posts/${post.id}/edit`"
      >EDIT</NuxtLink
    >
     <NuxtLink style="color: green" :to="`/office/posts/${post.id}/images`"
      >IMAGES</NuxtLink
    >
    <NuxtLink style="color: red" :to="`/office/posts/${post.id}/remove`"
      >REMOVE</NuxtLink
    >
  </div>
  <div v-if="post">
    <div class="post_main">
      <div class="post__info__titles">
        title:
        <h2>
          {{ post.title }}
        </h2>
      </div>
      <div class="post__info__titles">
        content:
        <h3>
          {{ post.content }}
        </h3>
      </div>
    </div>
  </div>
</template>

<style scoped>
.post-footer {
  display: flex;
  justify-content: space-between;
  :only-child {
    cursor: pointer;
    border: 1px solid black;
    border-radius: 8px;
    padding: 5px;
  }
}
.control_methods {
  display: flex;
  justify-content: space-between;
}
.post__info__titles {
  display: flex;
  align-items: center;
}

.post_main {
  display: flex;
  flex-direction: column;
  border: 1px solid blue;
  padding: 10px;
  border-radius: 20px;
}
a {
  text-decoration: none;
}
</style>
