<script setup lang="ts">
const authStore = useAuthStore();

const logout = () => {
    localStorage.removeItem("AUTH_TOKEN");
    window.location.reload();
};

const items = [
    {
        title: "Home",
        value: "foo",
        link: "/",
    },
    {
        title: "Posts",
        value: "bar",
        link: "/posts",
    },
    {
        title: "Office",
        value: "fizz",
        link: "/office",
    },
    {
        title: "Login",
        value: "buzz",
        link: "/auth/login",
    },
];

const route = useRoute();

const drawer = ref(false);
const group = ref(null);

let pageTitle = ref<string>("");

watch([group, route], () => {
    drawer.value = false;
    pageTitle.value = mapLinkToTitle(route.path);
});

onMounted(() => {
    pageTitle.value = mapLinkToTitle(route.path);
});

const mapLinkToTitle = (route: string) => {
    let title: string = "";
    items.map((item) => {
        if (item.link === route) {
            title = item.title;
        }
    });
    return title;
};
</script>

<template>
    <v-app>
        <v-app-bar :mobile="false" color="primary">
            <v-app-bar-nav-icon
                @click.stop="drawer = !drawer"
                variant="text"
            ></v-app-bar-nav-icon>
            <v-app-bar-title>{{ pageTitle }}</v-app-bar-title>
            <v-btn
                icon="$logout"
                variant="text"
                @click="logout"
                v-if="authStore.ssrFriendlyUser?.id"
            ></v-btn>
        </v-app-bar>

        <v-navigation-drawer temporary v-model="drawer">
            <v-list>
                <NuxtLink
                    custom
                    v-slot="{ href, isActive, navigate }"
                    v-for="item in items"
                    :to="item.link"
                    :key="item.link"
                >
                    <v-list-item
                        @click="navigate"
                        :href="href"
                        :active="isActive"
                        :title="item.title"
                    >
                    </v-list-item>
                </NuxtLink>
            </v-list>
        </v-navigation-drawer>

        <v-main class="appMain">
            <v-container fluid>
                <!-- при ошибке что нет nuxtPage нужно прописать <slot></slot> тк nuxtpage был зареган в app.vue а тут уже можно просто слот -->
                <slot></slot>
            </v-container>
        </v-main>
        <Footer/>
    </v-app>
</template>

<style scoped>
.logoutbtn {
    cursor: pointer;
    padding: 3px;
    border-radius: 5px;
    border: 1px solid red;
}

.appIsNotMounted .appMain{
	--v-layout-top:64px !important;
}
</style>
