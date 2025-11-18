import type { AsyncData } from "#app";
import type { NuxtError } from "#app";

// type asyncDatatype = Awaited<ReturnType<typeof useAsyncData<any, any>>>;

const watchError = <TError>(error: TError, effect: (e: TError) => void) => {
  watch(
    [error],
    () => {
      effect(error);
    },
    { immediate: true }
  );
};


// export function dataOrFail1<T>(asyncData: AsyncData<T | undefined, NuxtError<any> | undefined>){
export function useDataOrFail<
  T extends Awaited<ReturnType<typeof useAsyncData<any, NuxtError>>>
>(
  asyncData: T
): T extends Awaited<ReturnType<typeof useAsyncData<infer R1>>>
  ? Ref<Exclude<R1, undefined>>
  : never {
  const result = asyncData;
    
  watchError(result.error, (error) => {
    if (error.value) {
      throw createError({
        ...error.value,
        fatal: true,
      });
    }
  });

  return result.data as any;
}

export function useCritical<
  T extends Awaited<ReturnType<typeof useAsyncData<any, NuxtError>>>
>(asyncData: T) {
  const result = asyncData;

  watchError(result.error, (error) => {
    if (error.value) {
      throw createError({
        ...error.value,
        fatal: true,
      });
    }
  });

  return result;
}

export function useWithAlert<
  T extends Awaited<ReturnType<typeof useAsyncData<any, NuxtError>>>
>(asyncData: T, msg?: string) {
  const result = asyncData;

  if (import.meta.browser) {
    const alertsStore = useAlertsStore();

    watchError(result.error, (e) => {
      // if (error.value) alertsStore.append(error.value.message)
      
      if (result.error.value) alertsStore.append(msg ?? 'error');
    });
  }

  return result;
}
