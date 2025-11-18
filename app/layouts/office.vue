<script setup lang="ts">
const items = [
    {
        title: "Office",
        value: "foo",
        link: "/office",
    },
    {
        title: "Posts",
        value: "bar",
        link: "/office/posts",
    },
    {
        title: "Create Post",
        value: "fizz",
        link: "/office/posts/create",
    },
    {
        title: "Unauthorized",
        value: "foo",
        link: "/",
    },
];

const drawer = ref(false);
const group = ref(null);

watch(group, () => {
    drawer.value = false;
});
</script>

<template>
    <v-app>
        <v-app-bar :mobile="false" color="primary">
            <v-app-bar-nav-icon
                @click.stop="drawer = !drawer"
                variant="text"
            ></v-app-bar-nav-icon>

            <v-toolbar-title>My files</v-toolbar-title>

            <v-btn icon="$dotsVertical" variant="text"></v-btn>
        </v-app-bar>

        <v-navigation-drawer temporary v-model="drawer">
            <v-list>
                <NuxtLink
                    custom
                    #="{ href, isExactActive, navigate }"
                    v-for="item in items"
                    :key="item.link"
                    :to="item.link"
                >
                    <v-list-item
                        tag="a"
                        @click="navigate"
                        :href="href"
                        :active="isExactActive"
                        :title="item.title"
                    >
                    </v-list-item>
                </NuxtLink>
            </v-list>
        </v-navigation-drawer>

        <v-main>
            <!-- при ошибке что нет nuxtPage нужно прописать <slot></slot> тк nuxtpage был зареган в app.vue а тут уже можно просто слот -->
            <v-container fluid>
                <slot></slot>
            </v-container>
        </v-main>
        <Footer/>
    </v-app>
</template>

<style scoped>
.links {
    display: flex;
    gap: 5px;
}
footer {
    position: absolute;
    bottom: 0;
    width: 100%;
    display: flex;
    justify-content: center;
}
body {
    position: relative;
}

nav {
    margin-bottom: 30px;
}
.logoutbtn {
    cursor: pointer;
    padding: 3px;
    border-radius: 5px;
    border: 1px solid red;
}
</style>
