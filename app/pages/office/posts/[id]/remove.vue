<script setup lang="ts">

const {$api} = useNuxtApp()

const {params} = useRoute()


const deletePost = async () => {
    const res = await $api.posts.remove(params.id as string)
    if(res) navigateTo({name: "office/posts"})
};
</script>

<template>
  <div>
    <button @click="deletePost">Удалить пост</button>
  </div>
</template>

<style scoped>
div {
  display: flex;
  justify-content: center;
  button {
    padding: 10px;
    border-radius: 10px;
    border: none;
    color: white;
    background-color: red;
    font-style: oblique;
    font-size: 1.2rem;
  }
}
</style>
