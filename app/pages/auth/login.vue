<script setup lang="ts">
const { $appFetch, $api } = useNuxtApp();

const { form, errors, notice, pending, send, success } = useForm(
  $api.auth.login,
  { login: "", password: "" },
  (res) => {
    localStorage.setItem("AUTH_TOKEN", res.token);
    navigateTo({ name: "index"})
  }
);

// const auth = async () => {
//   try {
//     const res = await $api.auth.login(formData);
//     localStorage.setItem("AUTH_TOKEN", res.token);
//     console.log(res);
//   } catch (e: any) {
//     console.log();

//     error.value = e;
//   }
// };
</script>

<template>
  <h1>Login page</h1>
  <form @submit.prevent="send">
    <div>
      <label for="username">username</label>
      <input name="username" v-model="form.login" type="text" />
      <span class="error" v-if="errors['login']">{{ errors.login }}</span>
    </div>
    <div>
      <label for="pass">password</label>
      <input v-model="form.password" name="pass" type="text" />
      <span class="error" v-if="errors['password']">{{ errors.password }}</span>
    </div>
    <button :disabled="pending">login</button>
  </form>
</template>

<style scoped>
form {
  display: flex;
  flex-direction: column;
  gap: 10px;
  width: fit-content;
}

.error {
  color: red;
  margin-left: 10px;
}
</style>
