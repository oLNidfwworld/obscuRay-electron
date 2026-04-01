import { onMounted, ref } from "vue";
import type { TransportOptions } from "./types";
import type { BaseTransportWithRefreshChannel, TransportResponse } from "electron/api/types";


export function useBaseTransportWithRefreshChannel<T>(
    transportObject: BaseTransportWithRefreshChannel<T>,
    options: TransportOptions = {
        'immediate': true
    }
) {
    const data = ref<T>();
    const pending = ref(true);
    const error = ref<string>();

    const execute = async () => {
        pending.value = true;
        try {
            const res = await transportObject.load();
            if ('error' in res) {
                error.value = res.error;
                return
            }
            error.value = '';
            data.value = res.data;
            return res;
        } catch (err: any) {
            error.value = err;
            return;
        } finally {
            pending.value = false;
        }
    };

    if (options.immediate) {
        execute();
    }

    // TODO: отписка от канала при размонтировании компонента, опциональная подписка на канал
    onMounted(() => {
        transportObject.onRefresh(async () => {
            const result = await transportObject.load();
            if (!('error' in result)) {
                data.value = result.data;
            }
        });
    })

    return {
        execute,
        data,
        pending,
    }
}   