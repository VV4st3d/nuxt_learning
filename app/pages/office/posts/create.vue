<script setup lang="ts">
// definePageMeta({ middleware: "check-auth" });

const { $api } = useNuxtApp();

const {
  form: formData,
  errors,
  send: addPost,
} = useForm($api.posts.add, { title: "", content: "", url: "" }, (post) =>
  navigateTo({ name: "posts-id", params: { id: post.id } })
);

const rule = (value: string) => {
  return !!value || "Пустое поле недопустимо";
};

// const formData = reactive({
//   title: "",
//   content: "",
// });
// const res = await $appFetch("posts", {
//   method: "POST",
//   body: {
//     url: formData.title?.length,
//     title: formData.title,
//     content: formData.content,
//   }
// });
// console.log(res)
</script>

<template>
  <div class="form_add__wrap">
    <form class="form-addPost" @submit.prevent="addPost">
      <v-text-field
        :rules="[rule]"
        min-width="300px"
        :error-messages="errors.url"
        v-model="formData.url"
        label="url"
      />
      <v-text-field
        :rules="[rule]"
        min-width="300px"
        :error-messages="errors.title"
        v-model="formData.title"
        label="title"
      />
      <v-text-field
        :rules="[rule]"
        min-width="300px"
        :error-messages="errors.content"
        v-model="formData.content"
        label="content"
      />
      <v-btn rounded="lg" size="x-large" block type="submit">add post</v-btn>
    </form>
  </div>
</template>

<style scoped>
.form-addPost {
  justify-content: center;
  margin-top: 100px;
  align-items: center;
  display: flex;
  flex-direction: column;
  gap: 10px;
  width: fit-content;
}
.error-createPost {
  color: red;
  margin-left: 10px;
}
.form_add__wrap {
  display: flex;
  justify-content: center;
}
</style>
