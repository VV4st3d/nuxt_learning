import { aliases, mdi } from "vuetify/iconsets/mdi-svg";
import "vuetify/styles";
import { createVuetify } from "vuetify";
import { mdiDotsVertical } from "@mdi/js";
import { mdiLogout } from "@mdi/js";
import { VFileUpload } from "vuetify/labs/VFileUpload";
import { mdiSort } from '@mdi/js';
import { mdiDeleteCircle } from '@mdi/js';
import { mdiPencil } from '@mdi/js';
import { mdiImageMultipleOutline } from '@mdi/js';

aliases["dotsVertical"] = mdiDotsVertical;
aliases["logout"] = mdiLogout;
aliases["sort"] = mdiSort;
aliases["edit"] = mdiPencil;
aliases["delete"] = mdiDeleteCircle;
aliases["images"] = mdiImageMultipleOutline;

export default defineNuxtPlugin((app) => {
    const vuetify = createVuetify({
        components: { VFileUpload },
        ssr: true,
        icons: {
            defaultSet: "mdi",
            aliases,
            sets: {
                mdi,
            },
        },
    });
    app.vueApp.use(vuetify);
});
