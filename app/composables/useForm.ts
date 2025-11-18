import type { Reactive } from "vue";
import { FetchError } from "ofetch";

const useForm = <TFormData extends Record<string, unknown>, TResult>(
  apiFn: (args: TFormData) => Promise<TResult>,
  formData: TFormData,
  onSuccess?: (args: TResult) => void
) => {
  const form = reactive<TFormData>(formData);
  const errors = ref<
    Record<keyof TFormData, string | undefined> | 
    Record<string, string>
  >({});
  const notice = ref<string | null>();
  const pending = ref(false);
  const success = ref(false);

  async function send() {
    errors.value = {};
    notice.value = "";
    pending.value = true;
    success.value = false;

    try {
      const result = await apiFn(formData);
      success.value = true;
      
      onSuccess && onSuccess(result);
    } catch (error) {
      
      if (error instanceof FetchError && error.status === 422) {
        const eData = error.data as Bug422;
        
        eData.forEach((bug) => {
          if (bug[0] in form) {
            errors.value[bug[0]] = ruleToText(bug[1], bug[2]);
          }
        });
      } else {
        notice.value = "Непредвиденная ошибка на сервере";
      }
    }
    pending.value = false;
  }

  return {
    send,
    errors,
    notice,
    pending,
    success,
    form,
  };
};

type Bug422 = Array<[string, string, Array<string | number>]>;

export default useForm;
