import CryptoJS from "crypto-js";

const key = CryptoJS.enc.Utf8.parse("12345678901234567890123456789012");
const iv = CryptoJS.enc.Utf8.parse("1234567890123456");

export function decryptAES(encryptedData) {
	try {
		const decrypted = CryptoJS.AES.decrypt(encryptedData, key, {
			iv: iv,
			mode: CryptoJS.mode.CBC,
			padding: CryptoJS.pad.Pkcs7,
		});

		const utf8Data = decrypted.toString(CryptoJS.enc.Utf8);

		return JSON.parse(utf8Data);
	} catch (error) {
		console.error("Decryption failed:", error);

		return null;
	}
}
