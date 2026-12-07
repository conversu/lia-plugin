import { v4 as uuidv4 } from 'uuid';

export function isMobileDevice(): boolean {

  if (/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)) {
    return true;
  }
  return false;
}

export function isIOS() {
  return /iPad|iPhone|iPod/.test(navigator.userAgent);
}


export const delay = (seconds: number) => new Promise(
  resolve => setTimeout(resolve, seconds * 1000)
);


export function generateKey() {

  return uuidv4();
}


export function range(lowEnd: number, highEnd: number): number[] {
  var list = [];
  for (var i = lowEnd; i <= highEnd; i++) {
    list.push(i);
  }

  return list;
}

/** Origem (protocolo + host + porta) de uma URL, para comparar com MessageEvent.origin. */
export function originOf(url?: string | null): string | null {
  if (!url) return null;
  try {
    return new URL(url).origin;
  } catch {
    return null;
  }
}

/** Dados de um postMessage: aceita objeto ou JSON em texto; qualquer outra coisa vira null (não quebra o listener). */
export function parseMessageData(data: unknown): Record<string, any> | null {
  if (data && typeof data === 'object') return data as Record<string, any>;
  if (typeof data !== 'string') return null;
  try {
    const parsed = JSON.parse(data);
    return parsed && typeof parsed === 'object' ? parsed : null;
  } catch {
    return null;
  }
}

export async function sleep(ms: number) {
	  return new Promise(resolve => setTimeout(resolve, ms));
}


