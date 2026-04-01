export type TransportResponse<T extends any> = { data: T } | { error: string }

// TODO: вынести тип для транспорта без канала обновления
export type BaseTransportWithRefreshChannel<T extends any> = {
    load: () => Promise<TransportResponse<T>>,
    save: () => Promise<TransportResponse<T>>,
    onRefresh: (callback: () => Promise<void>) => void
    refresh: () => void
}