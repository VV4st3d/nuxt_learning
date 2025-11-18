<script setup lang="ts">
import { PostsComments } from "#components";
import type { BasePost } from "~/repository/posts";
import type { Image, Comment } from "~/repository/images";

const { params } = useRoute();

const { $api } = useNuxtApp();

const authStore = useAuthStore();

const dialog = ref(false);
const commentImages = ref<Comment[] | undefined>([]);
const imageComment = ref<string>("");
const currentImage = ref<Image>();

//Можно указать можно не указать тип, потому что и так в api.posts.one указывали возвращаемый тип
const post = useDataOrFail(
    await useAsyncData<BasePost>(`post-${params.id}`, () => {
        return $api.posts.one(params.id as string);
    })
);

const { data: images } = useWithAlert(
    await useAsyncData(`imageswithid${params.id}`, () =>
        $api.images.images(params.id as string)
    ),
    "Failed when try to get images"
);

const addImageComment = async (ImageId: string | number) => {
    const { send } = useForm(
        $api.images.addImageComment.bind(null, ImageId),
        {
            text: imageComment.value,
        },
        async () => {
            imageComment.value = "";
            await getImageComments(ImageId);
        }
    );
    try {
        await send();
    } catch (error) {
        console.log(error);
    }
};

const getImageComments = async (imageId: string | number) => {
    const res = await $api.images.imagesComments(imageId);
    return (commentImages.value = res);
};

const openModal = async (image: Image) => {
    dialog.value = true;
    currentImage.value = image;
    await getImageComments(image.id);
};

const deleteComment = async (
    commentId: string | number,
    imageId: string | number
) => {
    try {
        await $api.posts.deleteComment(commentId);
        await getImageComments(imageId);
    } catch (error) {
        console.log(error);
    }
};

// const [comments, images] = await Promise.all([
//   useAppFetch<any>(`/comments/post/${postId.value}`),
//   useAppFetch<any>(`/images/post/${postId.value}`),
// ]);
</script>

<template>
    <div v-if="post">
        <v-card variant="text">
            <v-card-title class="text-h3 d-flex justify-center">{{
                post.title
            }}</v-card-title>
            <v-card-text class="border-md text-h6">{{ post.content }}</v-card-text>
        </v-card>

        <div v-if="images && images.length">
            <div class="text-h6 text-center">IMAGES</div>
            <v-carousel>
                <v-carousel-item
                    class="cursor-pointer"
                    v-for="image in images"
                    :key="image.name"
                    @click="() => openModal(image)"
                    cover
                    :src="`http://localhost:3001/uploads/${image.name}`"
                >
                </v-carousel-item>
            </v-carousel>
        </div>
        <PostsComments :id="post.id" />
        <v-dialog v-model="dialog" width="auto">
            <v-card
                max-width="400"
                text="You can add your comment to this image"
                title="Image"
            >
                <b> comments </b>
                <v-card
                    class="ma-3"
                    variant="outlined"
                    v-for="comment in commentImages"
                    :key="comment.id"
                >
                    <v-row
                        class="ma-3"
                        justify="space-between"
                        v-if="authStore.ssrFriendlyUser?.id === comment.UserId"
                    >
                        <h3>{{ comment.text }}</h3>
                        <v-btn
                            variant="flat"
                            @click="() => deleteComment(comment.id, currentImage!.id)"
                        >
                            X
                        </v-btn>
                    </v-row>
                </v-card>
                <img
                    :src="`http://localhost:3001/uploads/${currentImage!.name}`"
                />
                <template v-slot:actions>
                    <v-col>
                        <v-row align="center">
                            <v-text-field
                                hide-details="auto"
                                label="Comment text"
                                v-model="imageComment"
                            ></v-text-field>
                            <v-btn
                                @click="() => addImageComment(currentImage!.id)"
                                >add comment</v-btn
                            >
                        </v-row>
                        <v-row>
                            <v-btn
                                class="ms-auto"
                                text="Ok"
                                @click="dialog = false"
                            ></v-btn>
                        </v-row>
                    </v-col>
                </template>
            </v-card>
        </v-dialog>
    </div>
</template>
