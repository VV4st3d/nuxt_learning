<script setup lang="ts">
const { $api } = useNuxtApp();
const res = useDataOrFail(await useAsyncData(() => $api.posts.allmy()));
const itemsPerPage = ref(3);

const headers = ref([
    {
        title: "id",
        align: "start" as const,
        sortable: false,
        key: "name",
        value: "id",
    },
    {
        title: "title",
        sortable: false,
        value: "title",
        key: "calories",
        align: "start" as const,
    },
    {
        title: "content",
        value: "content",
        sortable: false,
        key: "fat",
        align: "start" as const,
    },
    {
        title: "url",
        value: "url",
        key: "carbs",
        sortable: false,
        align: "start" as const,
    },
    {
        title: "userID",
        value: "UserId",
        key: "protein",
        sortable: false,
        align: "start" as const,
    },
    {
        title: "moves",
        key: "moves",
        sortable: false,
        align: "center" as const,
        value: "123",
    },
]);
</script>

<template>
    <h1>Post page</h1>
    <v-col v-for="post in res" :key="post.id">
        <NuxtLink class="text-decoration-none" :to="`posts/${post.id}`">
            <v-card
                variant="outlined"
                class="mx-auto"
                color="surface-variant"
                :subtitle="post.content"
                :title="post.title"
            >
            </v-card>
        </NuxtLink>
    </v-col>
    <NuxtLink to="posts/-100">error post</NuxtLink>
    <v-data-table-server
        v-model:items-per-page="itemsPerPage"
        :headers="headers"
        :items="res"
        :items-length="res.length"
        hide-default-footer
    >
        <template v-slot:item.moves="{ item }">
            <div class="d-flex">
                <NuxtLink
                    :to="`/office/posts/${item.id}/edit`"
                    custom
                    #="{ href, navigate }"
                >
                    <v-btn
                        color="yellow"
                        variant="plain"
                        tag="a"
                        :href="href"
                        @click="navigate"
                        prepend-icon="$edit"
                    ></v-btn>
                </NuxtLink>
                <NuxtLink
                    :to="`/office/posts/${item.id}/images`"
                    custom
                    #="{ href, navigate }"
                >
                    <v-btn
                        color="blue"
                        variant="plain"
                        tag="a"
                        :href="href"
                        @click="navigate"
                        prepend-icon="$images"
                    ></v-btn
                ></NuxtLink>
                <NuxtLink
                    :to="`/office/posts/${item.id}/delete`"
                    custom
                    #="{ href, navigate }"
                >
                    <v-btn
                        color="red"
                        variant="plain"
                        tag="a"
                        :href="href"
                        @click="navigate"
                        prepend-icon="$delete"
                    ></v-btn
                ></NuxtLink>
            </div>
        </template>
    </v-data-table-server>
</template>
