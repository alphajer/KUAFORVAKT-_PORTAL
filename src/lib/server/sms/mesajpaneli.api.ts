// MesajPaneli SMS API wrapper
// Node.js 26+ native fetch API kullanır (Undici 8.0.2)
// Referans: C:\Users\mucic\Desktop\Nihai_berbe\bb\backend\MesajPaneliApi.js

export class CredentialsUsernamePassword {
	username: string;
	password: string;

	constructor(username: string, password: string) {
		this.username = username;
		this.password = password;
	}
}

export class TopluMesaj {
	metin: string;
	telefon: string;

	constructor(metin: string, telefon: string) {
		this.metin = metin;
		this.telefon = String(telefon);
	}
}

interface MesajPaneliOptions {
	endpoint?: string;
	verifySSL?: boolean;
	timeout?: number;
}

export class MesajPaneliApi {
	private credentials: CredentialsUsernamePassword;
	private endpoint: string;
	private verifySSL: boolean;
	private timeout: number;

	constructor(credentials: CredentialsUsernamePassword, options: MesajPaneliOptions = {}) {
		this.credentials = credentials;
		this.endpoint = options.endpoint ?? 'https://api.mesajpaneli.com/json_api/api';
		this.verifySSL = options.verifySSL ?? true;
		this.timeout = options.timeout ?? 50_000;
	}

	async topluMesajGonder(
		msgBaslik: string,
		topluMesaj: TopluMesaj,
		tr: boolean = false,
		start: string | null = null
	): Promise<any> {
		if (!msgBaslik || String(msgBaslik).length < 3) {
			throw new Error('Başlık minimum 3 karakterden oluşmalıdır.');
		}
		if (!topluMesaj?.metin || !topluMesaj?.telefon) {
			throw new Error('Mesaj metni ve telefon zorunludur.');
		}

		const payload: any = {
			user: { name: this.credentials.username, pass: this.credentials.password },
			msgBaslik: msgBaslik,
			msgData: [
				{
					msg: topluMesaj.metin,
					tel: [topluMesaj.telefon],
				},
			],
		};

		if (tr) payload.tr = true;
		if (start != null) payload.start = start;

		const b64 = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64');
		const form = new URLSearchParams({ data: b64 });

		// Native fetch API - Node.js 26+ (Undici 8.0.2)
		const res = await fetch(this.endpoint, {
			method: 'POST',
			body: form,
			headers: { 'User-Agent': 'NODE_API' },
			signal: AbortSignal.timeout(this.timeout),
		});

		const text = await res.text();
		const decoded = Buffer.from(text, 'base64').toString('utf8');

		let json: any;
		try {
			json = JSON.parse(decoded);
		} catch {
			throw new Error('API response JSON parse edilemedi: ' + decoded);
		}

		if (json?.status === false) {
			throw new Error(json?.error || 'Girilen bilgileri kontrol ediniz');
		}

		return json;
	}
}

export function createSmsApi(): MesajPaneliApi {
	const user = process.env.SMS_USER || '';
	const pass = process.env.SMS_PASS || '';
	const endpoint = process.env.SMS_ENDPOINT || 'https://api.mesajpaneli.com/json_api/api';
	const verifySSL = String(process.env.SMS_VERIFY_SSL || 'true').toLowerCase() !== 'false';

	const credentials = new CredentialsUsernamePassword(user, pass);

	return new MesajPaneliApi(credentials, {
		endpoint,
		verifySSL,
		timeout: 50_000,
	});
}

export async function sendSms(phone: string, message: string): Promise<any> {
	const api = createSmsApi();
	const baslik = process.env.SMS_BASLIK || 'TBS AV.ORT.';
	const mesaj = new TopluMesaj(message, phone);

	try {
		const resp = await api.topluMesajGonder(baslik, mesaj);
		return resp;
	} catch (e: any) {
		throw new Error(e?.message || String(e));
	}
}