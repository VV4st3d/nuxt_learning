<script setup lang="ts">
// defineMeta({ layout: "admin", middleware: "test", check: "check" });
const { $api } = useNuxtApp();

const rQuery = useIntOrString(
    useRouteStr(["page", "order"], "query", { page: "1", order: "desc" })
);

const route = useRoute();

// const { data, error } = await useAppFetch<FetchData[]>("/posts");
const response = useDataOrFail(
    await useAsyncData(
        `posts.page.${rQuery.value.page}.${rQuery.value.order}`,
        () =>
            $api.posts.all({
                batch: 4,
                page: rQuery.value.page as number,
                order: rQuery.value.order as "asc" | "desc",
            },
          {
            images: true,
            user: true
          }),
        { watch: [rQuery.value] }
    )
);

</script>

<template>
    <h1>Posts page</h1>
    <NuxtLink
        #="{ href, navigate }"
        custom
        @click="() => (rQuery.order = rQuery.order === 'asc' ? 'desc' : 'asc')"
        :to="{
            name: 'posts',
            query: {
                page: rQuery.page,
                order: route.query.order === 'asc' ? 'desc' : 'asc',
            },
        }"
    >
        <v-btn tag="a" :href="href" prepend-icon="$sort" @click="navigate"
            >Sort</v-btn
        >
    </NuxtLink>
    <v-col v-for="post in response.data" :key="post.id">
        <NuxtLink class="text-decoration-none" :to="`/posts/${post.id}`">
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
    <NuxtLink to="/posts/-100">error post</NuxtLink>
    <hr />
    <v-pagination
        :length="response.pagination.maxPage"
        v-model="rQuery.page as number"
        v-slot:item="{ page }"
    >
        <NuxtLink
            :to="{ name: 'posts', query: { page, order: rQuery.order } }"
            #="{ href, navigate }"
            custom
            @click="
                () => {
                    rQuery.page = Number(page);
                }
            "
        >
            <v-btn @click="navigate" tag="a" :href="href">{{ page }}</v-btn>
        </NuxtLink>
    </v-pagination>
</template>
