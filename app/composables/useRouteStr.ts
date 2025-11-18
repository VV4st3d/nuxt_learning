import type { PostListQuery } from "~/repository/posts";

export const useRouteStr = <T extends keyof PostListQuery>(
    names: T[],
    target: "query" | "params",
    defaultVal: Partial<Record<T, string>>
) => {
    const route = useRoute();
    const resultObj = ref<Partial<Record<T, PostListQuery[T]>>>({});

    names.forEach((name) => {
        if (!route[target][name]) {
            return (resultObj.value[name] = defaultVal[name]);
        }
        resultObj.value[name] = route[target][name];
    });
    return resultObj;
};
