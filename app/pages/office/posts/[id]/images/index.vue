<script setup lang="ts">
const { $api } = useNuxtApp();
const { params } = useRoute();

const { data: images, refresh } = useWithAlert(
    await useAsyncData(`imageswithid${params.id}`, () =>
        $api.images.images(params.id as string)
    ),
    "Failed when try to get images"
);

const { form, send, errors } = useForm(
    $api.images.uploadImage.bind(null, params.id as string),
    { 'image[]': [] as File[] },
    async () => {
        await refresh()
        form['image[]'] = []
    }
);


const deleteImage = async (id: string | number) => {
    try {
        await $api.images.deleteImg(id);
        refresh();
    } catch (error) {
        console.log(error);
    }
};
</script>

<template>
    <div>
        <h1>image page</h1>
        <v-carousel v-if="images && images.length">
            <v-carousel-item
                v-for="image in images"
                :key="image.name"
                cover
                :src="`http://localhost:3001/uploads/${image.name}`"
            >
                <v-btn class="delete_btn" @click="() => deleteImage(image.id)"
                    >X
                </v-btn>
            </v-carousel-item>
        </v-carousel>
        <form @submit.prevent="send">
            <div>
                <v-file-upload v-model="form['image[]']"></v-file-upload>
                <span style="color: red" v-if="errors['image[]']">{{ errors['image[]'] }}</span>
                
            </div>
            <v-btn type="submit">upload</v-btn>
        </form>
    </div>
</template>

<style scoped>
.delete_btn {
    margin-top: 10px;
    margin-left: 5px;
}
</style>
