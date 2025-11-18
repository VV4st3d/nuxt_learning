<script setup lang="ts">
import type { Post } from "~/repository/posts";

const route = useRoute();

const { $api } = useNuxtApp();

const postId = computed(() => Number(route.params.id));


const {
  data: post,
  status
} = useCritical(
  await useAsyncData<Post>(
    `post-${postId.value}`,
    () => {
      return $api.posts.one(postId.value);
    },
    { watch: [() => route.fullPath] }
  )
);

</script>

<template>
  <NuxtPage v-if="post && status === 'success'" :post="post" />
</template>
