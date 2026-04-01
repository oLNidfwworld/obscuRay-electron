import { ipcRenderer, contextBridge } from 'electron'  
import { PROFILES_ENDPOINT } from './api/profile/consts'

// --------- Expose some API to the Renderer process ---------
contextBridge.exposeInMainWorld('ipcRenderer', {
  on(...args: Parameters<typeof ipcRenderer.on>) {
    const [channel, listener] = args
    return ipcRenderer.on(channel, (event, ...args) => listener(event, ...args))
  },
  off(...args: Parameters<typeof ipcRenderer.off>) {
    const [channel, ...omit] = args
    return ipcRenderer.off(channel, ...omit)
  },
  send(...args: Parameters<typeof ipcRenderer.send>) {
    const [channel, ...omit] = args
    return ipcRenderer.send(channel, ...omit)
  },
  invoke(...args: Parameters<typeof ipcRenderer.invoke>) {
    const [channel, ...omit] = args
    return ipcRenderer.invoke(channel, ...omit)
  },

})
contextBridge.exposeInMainWorld('versions', {
  node: () => process.versions.node,
  chrome: () => process.versions.chrome,
  electron: () => process.versions.electron,
  ping: () => ipcRenderer.invoke('ping')
})

contextBridge.exposeInMainWorld('controls', {
  minimize: () => ipcRenderer.send('window:minimize'), 
  close: () => ipcRenderer.send('window:close')
})

contextBridge.exposeInMainWorld(PROFILES_ENDPOINT.BASE, { 
  load: () => ipcRenderer.invoke(PROFILES_ENDPOINT.LOAD),
  save: () => ipcRenderer.invoke(PROFILES_ENDPOINT.SAVE),
  refresh: () => {
    ipcRenderer.send(PROFILES_ENDPOINT.REFRESH);
  },
  onRefresh : (callback: () => void) => {
    ipcRenderer.on(PROFILES_ENDPOINT.ON_REFRESH, () => {
      callback()
    })
  }
})

