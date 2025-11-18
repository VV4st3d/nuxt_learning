<script setup lang="ts">
import type { BasePost } from "~/repository/posts";

const props = defineProps<{ post: BasePost }>();

const { $api } = useNuxtApp();

const { post } = props;

const { params } = useRoute();

const { form, send } = useForm(
  $api.posts.update.bind(null, params.id as string),
  { content: post.content, title: post.title, url: `updated${Math.random()}` },
  () => {
    navigateTo({ name: "office-posts-id", params: { id: params.id } });
  }
);
</script>

<template>
  <h1>EDIT POST</h1>
  <div class="form_wrapper">
    <form class="form_init" @submit.prevent="send">
      <div class="form_wrap">
        <v-text-field
          v-model="form.title"
          label="Title:"
          type="text"
          width="100%"
          variant="outlined"
          clearable
        ></v-text-field>
        <v-text-field
          v-model="form.content"
          variant="outlined"
          label="Content:"
          type="text"
          clearable
        />
      </div>
      <v-btn
        class="btn-footer"
        rounded="lg"
        size="x-large"
        type="submit"
        color="blue"
        width="50%"
        >Save</v-btn
      >
    </form>
  </div>
</template>

<style scoped>
.form_wrap {
  display: flex;
  flex-direction: column;
  width: 100%;
  margin: 20px;
}

.form_init {
  width: 70%;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.form_wrapper {
  display: flex;
  justify-content: center;
}

</style>
