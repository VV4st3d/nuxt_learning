export function createImagesRepository(
    appFetch: typeof $fetch
) {
    return {
        images(id: string | number) {
            return appFetch<Image[]>(`images/post/${id}`);
        },
        imagesComments(id: string | number) {
            return appFetch<Comment[]>(`comments/image/${id}`);
        },
        deleteImg(id: string | number) {
            return appFetch<boolean>(`images/${id}`, { method: "delete" });
        },
        uploadImage(id: string | number, data: any) {
            const body = new FormData();

            data["image[]"].forEach((image: any, i: number) => {
                body.append("image[]", image);
            });

            return appFetch<Image>(`images/post/${id}`, {
                method: "post",
                body,
            });
        },
         addImageComment(id: string | number, body: CommentMsg) {
            return appFetch(`comments/image/${id}`, { method: "post", body });
        },
    };
}

export interface CommentMsg {
    text: string;
}

export interface Image {
    id: number;
    name: string;
    createdAt: string;
    updatedAt: string;
    PostId: number;
}

export interface Comment {
    id: number;
    text: string;
    createdAt: string;
    updatedAt: string;
    UserId: number;
    PostId: number;
    ImageId: any;
}