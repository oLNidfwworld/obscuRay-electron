import { writeFile, readFile, access } from "fs/promises";
import { USER_DATA } from "../../globals";
import path from "path";
import { constants } from "fs";
import { Profile } from "./types";
import { clipboard } from "electron";
import type { TransportResponse } from "../types";

function isProfile(arg: any): arg is Profile {
    return typeof arg === 'object' &&
        typeof arg.id === 'string' &&
        typeof arg.name === 'string' &&
        typeof arg.vless === 'string' &&
        typeof arg.isActive === 'boolean';
}

const PROFILES_PATH = path.join(USER_DATA, 'profiles.json');

export async function initBaseProfileFile() {
    try {
        await access(PROFILES_PATH, constants.F_OK);
    } catch (err) {
        console.log('wtf')
        if (err instanceof Error && err.message.includes('no such file or directory')) {
            console.log('profiles.json not found, creating a new one...')
            await writeFile(PROFILES_PATH, JSON.stringify([]), { 'mode': 0o644 });
        }
    }
}

async function saveProfile(profileData: Omit<Profile, 'id'>[] | Omit<Profile, 'id'>) {
    try {
        if (!Array.isArray(profileData)) {
            const _profiles = await loadProfiles();
            if ('error' in _profiles) {
                throw new Error(_profiles.error);
            }
            let maxId = _profiles.data.reduce((max, p) => {
                const num = Number(p.id);
                return num > max ? num : max;
            }, 0);

            const newProfilesData: Profile[] = [
                ..._profiles.data,
                {
                    id: (++maxId).toString(),
                    ...profileData
                }
            ];

            await writeFile(
                PROFILES_PATH,
                JSON.stringify(newProfilesData),
                { 'mode': 0o644 }
            );
            return {
                data: newProfilesData
            };
        } else {
            const newProfilesData: Profile[] = profileData.map((profile, index) => ({
                id: index.toString(),
                ...profile
            }));
            await writeFile(PROFILES_PATH, JSON.stringify(newProfilesData), { 'mode': 0o644 });
            return {
                data: newProfilesData
            };
        }
    } catch (err) {
        return {
            error: err instanceof Error ? err.message : String(err)
        };
    }
}

export async function saveProfileFromClipboard(): Promise<TransportResponse<Profile[]>> {
    const text = clipboard.readText();

    try {
        const url = new URL(text);
        if (url.protocol !== 'vless:') {
            throw new Error('Clipboard content is not a valid VLESS URL');
        }
        const result = await saveProfile({
            'isActive': false,
            'name': url.hash,
            'vless': text
        })
        if ( result.error ){
            throw new Error(result.error);
        }
        return result
    } catch (err) {
        return {
            error: err instanceof Error ? err.message : String(err)
        }
    } 
}

export async function loadProfiles(): Promise<TransportResponse<Profile[]>> {
    try {
        const data = await readFile(PROFILES_PATH, 'utf-8');
        const profilesArray = JSON.parse(data);
        if (!(Array.isArray(profilesArray) && profilesArray.every(isProfile))) {
            throw new Error('Invalid profile data format');
        }
        return {
            data: profilesArray
        }
    }
    catch (err) {
        return {
            error: err instanceof Error ? err.message : String(err)
        };
    }
}