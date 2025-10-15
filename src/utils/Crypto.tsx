import AES, { Algorithms } from 'react-native-aes-crypto';
import * as Keychain from 'react-native-keychain';
import { EncryptedRecord } from '../types/MainTypes';

const SERVICE_NAME = 'moodlocker_encryption_key';
const KEY_ALIAS = 'moodlocker-key-alias';

export async function generateAndStoreKey(): Promise<string> {
  const key = await AES.randomKey(32);
  await Keychain.setGenericPassword(KEY_ALIAS, key, {
    service: SERVICE_NAME,
  });
  return key;
}

export async function getKey(): Promise<string> {
  const creds = await Keychain.getGenericPassword({ service: SERVICE_NAME });
  if (creds) {
    return creds.password;
  }
  return await generateAndStoreKey();
}

const ALGORITHM: Algorithms = 'aes-256-cbc';

export async function encryptPayload(
  plaintext: string,
): Promise<EncryptedRecord> {
  const key = await getKey();
  const iv = await AES.randomKey(16);
  const ciphertext = await AES.encrypt(plaintext, key, iv, ALGORITHM);
  return { iv, ciphertext };
}

export async function decryptPayload(record: EncryptedRecord): Promise<string> {
  const key = await getKey();
  return AES.decrypt(record.ciphertext, key, record.iv, ALGORITHM);
}
