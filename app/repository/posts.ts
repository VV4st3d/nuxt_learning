import type { User } from "./auth";
import type { Comment, CommentMsg, Image } from "./images";

export function createPostsRepository(appFetch: typeof $fetch) {
    return {
        all<W extends WithObj>(query?: PostListQuery, withObj?: W) {            
            return appFetch<PageWithData<DynamicPost<W>[]>>("posts", {
                query: {
                    ...query,
                    "with[]": withObj ? Object.keys(withObj): [],
                },
            });
        },
        allmy() {
            return appFetch<BasePost[]>("posts/my");
        },
        one(id: string | number) {
            return appFetch<BasePost>(`posts/${id}`);
        },
        add(body: Partial<BasePost>) {
            return appFetch<BasePost>("posts", { method: "post", body });
        },
        remove(id: string | number) {
            return appFetch<BasePost>(`/posts/${id}`, { method: "delete" });
        },
        update(id: string | number, body: Partial<BasePost>) {
            return appFetch<BasePost>(`posts/${id}`, { method: "put", body });
        },
        comments(id: string | number) {
            return appFetch<Comment[]>(`/comments/post/${id}`).then((data) =>
                data.reverse()
            );
        },
        addComment(id: string | number, body: CommentMsg) {
            return appFetch(`comments/post/${id}`, { method: "post", body });
        },
        deleteComment(id: string | number) {
            return appFetch<boolean>(`comments/${id}`, { method: "delete" });
        },
    };
}

export interface PageWithData<T> {
    data: T;
    pagination: {
        page: number;
        batch: number;
        count: number;
        maxPage: number;
    };
}

export interface BasePost {
    id: number;
    url: string;
    title: string;
    content: string;
    createdAt: string;
    updatedAt: string;
    UserId: number;
}

export type PostListQuery = Partial<{
    batch: number;
    page: number;
    order: "desc" | "asc";
}>;

export type WithObj = Partial<{
    user: boolean;
    images: boolean;
}>;


type DynamicPost<W extends WithObj> = BasePost & 
  (W['user'] extends true ? { User: User } : {}) &
  (W['images'] extends true ? { Images: Image[] } : {});