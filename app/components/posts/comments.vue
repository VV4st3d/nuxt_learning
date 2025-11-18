<script setup lang="ts">
const props = defineProps<{
    id: string | number;
}>();
const { $api } = useNuxtApp();

const authStore = useAuthStore();

// const [comments, images] = await Promise.all([
//   useAppFetch<any>(`/comments/post/${postId.value}`),
//   useAppFetch<any>(`/images/post/${postId.value}`),
// ]);
const { data: comments, refresh } = useWithAlert(
    await useAsyncData(`postwithid${props.id}`, () =>
        $api.posts.comments(props.id)
    ),
    "Failed when try to get comments"
);

const { form, send: sendComment } = useForm(
    $api.posts.addComment.bind(null, props.id),
    { text: "" },
    async () => {
        await refresh();
        form.text = "";
    }
);

const deleteComment = async (id: string | number) => {
    try {
        await $api.posts.deleteComment(id);
        await refresh();
    } catch (error) {
        console.log(error);
    }
};
</script>

<template>
    <div>
        <div class="d-flex ga-3 flex-column ma-3">
            <v-card
                v-for="comment in comments"
                :key="comment.id"
                variant="outlined"
                class="d-flex justify-space-between"
            >
                <v-card-title style="flex: auto; white-space: wrap;">
                    {{ comment.text }}
                </v-card-title>
                <div>
                    <v-card-actions
                        v-if="authStore.ssrFriendlyUser?.id === comment.UserId"
                    >
                        <v-btn
                            @click="deleteComment(comment.id)"
                            variant="flat"
                        >
                            Удалить
                        </v-btn>
                    </v-card-actions>
                </div>
            </v-card>
        </div>
        <div v-if="authStore.ssrFriendlyUser?.id">
            <h2>write comment</h2>
            <form @submit.prevent="sendComment">
                <v-text-field
                    placeholder="Текст комментария"
                    v-model="form.text"
                />
                <div class="d-flex justify-end">
                    <v-btn type="submit"> Send </v-btn>
                </div>
            </form>
        </div>
    </div>
</template>
