import type { PostListQuery } from "~/repository/posts";

export function useIntOrString<T extends keyof PostListQuery>(
    query: Ref<Partial<Record<T, PostListQuery[T]>>>
) {
    return computed(() => {
        const finalResult = ref<Partial<Record<T, PostListQuery[T]>>>({});
        Object.entries(query.value).forEach(([key, value]) => {
            if (!isNaN(Number(value))) {
                finalResult.value[key as T] = Number(value) as PostListQuery[T];
            } else {
                finalResult.value[key as T] = value as PostListQuery[T];
            }
        });
        return finalResult.value;
    });
}
