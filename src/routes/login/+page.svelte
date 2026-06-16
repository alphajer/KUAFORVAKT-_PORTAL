<script lang="ts">
	import BarberIcon from '$lib/assets/image/Barber.png';
	import KuaforIcon from '$lib/assets/image/Kuafor.png';

	type Step = 'phone' | 'otp';

	let step = $state<Step>('phone');
	let phone = $state('');
	let otp = $state('');
	let countdown = $state(0);
	let errorMessage = $state('');
	let isLoading = $state(false);
	let intervalId: ReturnType<typeof setInterval> | null = null;
	let isAdmin = $state(false);
	let otpInputs: HTMLInputElement[] = [];

	// Phone validation: 10 digits, starts with 5, no leading 0 or +
	const isValidPhone = $derived(/^5\d{9}$/.test(phone));

	// OTP validation: 6 digits only
	const isValidOtp = $derived(/^\d{6}$/.test(otp));

	// Total OTP expiry time in seconds (5 minutes)
	const TOTAL_TIME = 300;

	function handlePhoneChange(e: Event) {
		const input = e.target as HTMLInputElement;
		let value = input.value.replace(/\D/g, '');

		// İlk karakter 5 olmalı, değilse sadece 5 ile başlayan kısmı al
		if (value.length > 0 && value[0] !== '5') {
			const idx = value.indexOf('5');
			value = idx >= 0 ? value.slice(idx) : '';
		}

		phone = value.slice(0, 10);
		errorMessage = '';
	}

	function handlePhoneKeydown(e: KeyboardEvent) {
		const allowedKeys = [
			'Backspace', 'Delete', 'ArrowLeft', 'ArrowRight', 'Tab', 'Enter',
			'ArrowUp', 'ArrowDown', 'Home', 'End',
		];
		if (allowedKeys.includes(e.key)) return;

		if (!/^\d$/.test(e.key)) {
			e.preventDefault();
			return;
		}

		// İlk karakter 5 olmalı
		if (phone.length === 0 && e.key !== '5') {
			e.preventDefault();
			return;
		}

		// Max 10 hane
		if (phone.length >= 10) {
			e.preventDefault();
		}
	}

	function handleOtpChange(e: Event, index: number) {
		const input = e.target as HTMLInputElement;
		const value = input.value.replace(/\D/g, '').slice(-1);

		// Update otp string
		const newOtp = otp.split('');
		newOtp[index] = value;
		otp = newOtp.join('');

		// Auto-focus next input
		if (value && index < 5) {
			otpInputs[index + 1]?.focus();
		}
		errorMessage = '';
	}

	function handleOtpKeydown(e: KeyboardEvent, index: number) {
		if (e.key === 'Backspace' && !otp[index] && index > 0) {
			otpInputs[index - 1]?.focus();
		}
	}

	async function handleSendCode() {
		if (!isValidPhone) return;

		isLoading = true;
		errorMessage = '';

		try {
			const endpoint = isAdmin ? '/api/auth/admin-send-otp' : '/api/auth/send-otp';
			const res = await fetch(endpoint, {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ phone })
			});
			const data = await res.json();

			if (!data.success) {
				errorMessage = data.error || 'Kod gönderilemedi, lütfen tekrar deneyin';
				return;
			}

			step = 'otp';
			countdown = data.expiresIn || 300;

			if (intervalId) clearInterval(intervalId);
			intervalId = setInterval(() => {
				countdown--;
				if (countdown <= 0) {
					if (intervalId) clearInterval(intervalId);
				}
			}, 1000);
		} catch (e) {
			errorMessage = 'Bağlantı hatası, lütfen tekrar deneyin';
		} finally {
			isLoading = false;
		}
	}

	async function handleVerifyOtp() {
		if (!isValidOtp) return;

		isLoading = true;
		errorMessage = '';

		try {
			const res = await fetch('/api/auth/verify-otp', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ phone, otp })
			});
			const data = await res.json();

			if (!data.success) {
				errorMessage = data.error || 'Kod doğrulanamadı';
				otp = '';
				otpInputs[0]?.focus();
				return;
			}

			if (data.user?.role === 'admin') {
				window.location.href = '/admin';
			} else {
				window.location.href = '/user';
			}
		} catch (e) {
			errorMessage = 'Bağlantı hatası, lütfen tekrar deneyin';
		} finally {
			isLoading = false;
		}
	}

	function handleBackToPhone() {
		step = 'phone';
		otp = '';
		countdown = 0;
		errorMessage = '';
		if (intervalId) clearInterval(intervalId);
	}

	function maskPhone(p: string): string {
		if (p.length !== 10) return p;
		return `${p.slice(0, 3)} **** ${p.slice(-4)}`;
	}

	function formatTime(seconds: number): string {
		const mins = Math.floor(seconds / 60);
		const secs = seconds % 60;
		return `${mins}:${secs.toString().padStart(2, '0')}`;
	}

	function getProgress(): number {
		return (countdown / TOTAL_TIME) * 100;
	}
</script>

<svelte:head>
	<title>Giriş - BerberVakti | KuaförVakti</title>
</svelte:head>

<div class="min-h-screen bg-gradient-to-br from-gray-900 via-indigo-950 to-gray-900 flex items-center justify-center p-4">
	<!-- Background decoration -->
	<div class="absolute inset-0 overflow-hidden pointer-events-none">
		<div class="absolute -top-40 -right-40 w-80 h-80 bg-primary-500/10 rounded-full blur-3xl"></div>
		<div class="absolute -bottom-40 -left-40 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl"></div>
	</div>

	<div class="w-full max-w-md relative">
		<!-- Header -->
		<div class="text-center mb-8">
			<!-- Two Logos with Vertical Divider -->
			<div class="flex items-center justify-center gap-4 mb-4">
				<div class="flex flex-col items-center">
					<div class="w-16 h-16 rounded-full bg-gradient-to-br from-primary-500 to-primary-700 shadow-lg shadow-primary-500/30 overflow-hidden">
						<img src={BarberIcon} alt="Berber" class="w-full h-full object-contain" />
					</div>
					<span class="mt-1 text-xs text-gray-400">Berber</span>
				</div>

				<!-- Vertical Divider -->
				<div class="w-px h-14 bg-gray-600"></div>

				<div class="flex flex-col items-center">
					<div class="w-16 h-16 rounded-full bg-gradient-to-br from-primary-500 to-primary-700 shadow-lg shadow-primary-500/30 overflow-hidden">
						<img src={KuaforIcon} alt="Kuaför" class="w-full h-full object-contain" />
					</div>
					<span class="mt-1 text-xs text-gray-400">Kuaför</span>
				</div>
			</div>

			<h1 class="text-3xl font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent mb-2">
				BerberVakti | KuaförVakti
			</h1>
			<p class="text-gray-400">Hesabınıza giriş yapın</p>
		</div>

		<!-- Login Card -->
		<div class="bg-gray-800/80 backdrop-blur-xl rounded-3xl shadow-2xl p-8 border border-gray-700/50">
			<!-- Admin/User Toggle - sadece phone adımında -->
			{#if step === 'phone'}
				<div class="flex items-center justify-center mb-6 p-3 bg-gray-900/50 rounded-2xl">
					<span class="mr-3 text-sm font-medium {isAdmin ? 'text-gray-500' : 'text-white'}">Kullanıcı</span>
					<label class="relative inline-flex items-center cursor-pointer">
						<input type="checkbox" bind:checked={isAdmin} class="sr-only peer" />
						<div class="w-14 h-7 bg-gray-700 peer-focus:ring-2 peer-focus:ring-primary-500/50 rounded-full peer peer-checked:bg-primary-600 transition-all duration-300 after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-6 after:w-6 after:transition-all duration-300 peer-checked:after:translate-x-7"></div>
					</label>
					<span class="ml-3 text-sm font-medium {isAdmin ? 'text-white' : 'text-gray-500'}">Sistem</span>
				</div>
			{/if}

			<!-- Step Indicator -->
			<div class="flex items-center justify-center gap-3 mb-8">
				<div class="flex items-center gap-2 {step === 'phone' ? 'text-primary-400' : 'text-green-400'}">
					<div class="w-8 h-8 rounded-full flex items-center justify-center {step === 'phone' ? 'bg-primary-600 text-white ring-2 ring-primary-500/50' : 'bg-green-500 text-white'}">
						{#if step === 'phone'}
							<span class="text-sm font-bold">1</span>
						{:else}
							<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
								<path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"/>
							</svg>
						{/if}
					</div>
					<span class="text-sm font-medium">Telefon</span>
				</div>
				<div class="w-16 h-0.5 rounded {step === 'otp' ? 'bg-primary-500' : 'bg-gray-700'}"></div>
				<div class="flex items-center gap-2 {step === 'otp' ? 'text-primary-400' : 'text-gray-500'}">
					<div class="w-8 h-8 rounded-full flex items-center justify-center {step === 'otp' ? 'bg-primary-600 text-white ring-2 ring-primary-500/50' : 'bg-gray-700 text-gray-500'}">
						<span class="text-sm font-bold">2</span>
					</div>
					<span class="text-sm font-medium">Doğrulama</span>
				</div>
			</div>

			<!-- Error Message -->
			{#if errorMessage}
				<div class="mb-4 p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-sm flex items-center gap-2 animate-shake">
					<svg class="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
					</svg>
					{errorMessage}
				</div>
			{/if}

			{#if step === 'phone'}
				<!-- Step 1: Phone Number -->
				<div class="space-y-6">
					<div>
						<label for="phone" class="block text-sm font-medium text-gray-300 mb-3">
							Telefon Numarası
						</label>
						<div class="relative">
							<div class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
								<svg class="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
									<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
								</svg>
							</div>
							<input
								type="text"
								id="phone"
								inputmode="numeric"
								pattern="[5][0-9]*"
								maxlength="10"
								placeholder="5XX XXX XX XX"
								value={phone}
								oninput={handlePhoneChange}
								onkeydown={handlePhoneKeydown}
								class="w-full pl-12 pr-4 py-4 rounded-xl bg-gray-900/50 border-2 {isValidPhone ? 'border-gray-600 focus:border-primary-500' : 'border-gray-700 focus:border-primary-500/50'} text-white text-center text-xl tracking-widest placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-primary-500/30 transition-all"
							/>
						</div>
						<p class="mt-2 text-xs text-gray-500 text-center">Başında 0 veya + olmadan girin</p>
					</div>

					<button
						type="button"
						onclick={handleSendCode}
						disabled={!isValidPhone || isLoading}
						class="w-full py-4 px-4 rounded-xl font-semibold text-white transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed {isValidPhone && !isLoading
							? 'bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-500 hover:to-primary-600 shadow-lg shadow-primary-500/30 hover:shadow-primary-500/50'
							: 'bg-gray-700 text-gray-400'} flex items-center justify-center gap-2"
					>
						{#if isLoading}
							<svg class="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
								<circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
								<path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/>
							</svg>
							Gönderiliyor...
						{:else}
							<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
								<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"/>
							</svg>
							Kod Gönder
						{/if}
					</button>
				</div>
			{:else}
				<!-- Step 2: OTP Verification -->
				<div class="space-y-6">
					<div class="text-center">
						<p class="text-sm text-gray-400 mb-1">Doğrulama kodu</p>
						<p class="text-lg font-medium text-white tracking-wide">{maskPhone(phone)}</p>
					</div>

					<!-- OTP Input Boxes -->
					<div class="flex justify-center gap-2">
						{#each Array(6) as _, i}
							<input
								type="tel"
								inputmode="numeric"
								maxlength="1"
								value={otp[i] || ''}
								oninput={(e) => handleOtpChange(e, i)}
								onkeydown={(e) => handleOtpKeydown(e, i)}
								bind:this={otpInputs[i]}
								class="w-12 h-14 rounded-xl bg-gray-900/50 border-2 border-gray-700 text-center text-xl font-mono text-white focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/30 transition-all {otp[i] ? 'border-primary-500/50' : ''}"
							/>
						{/each}
					</div>

					<!-- Countdown Timer with Progress -->
					<div class="space-y-2">
						<div class="flex items-center justify-between text-sm">
							<span class="text-gray-400">Kalan süre</span>
							<span class="font-mono text-primary-400">{formatTime(countdown)}</span>
						</div>
						<div class="h-1.5 bg-gray-700 rounded-full overflow-hidden">
							<div
								class="h-full bg-gradient-to-r from-primary-600 to-primary-400 rounded-full transition-all duration-1000"
								style="width: {getProgress()}%"
							></div>
						</div>
					</div>

					<button
						type="button"
						onclick={handleVerifyOtp}
						disabled={!isValidOtp || isLoading}
						class="w-full py-4 px-4 rounded-xl font-semibold text-white transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed {isValidOtp && !isLoading
							? 'bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-500 hover:to-primary-600 shadow-lg shadow-primary-500/30 hover:shadow-primary-500/50'
							: 'bg-gray-700 text-gray-400'} flex items-center justify-center gap-2"
					>
						{#if isLoading}
							<svg class="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
								<circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
								<path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/>
							</svg>
							Doğrulanıyor...
						{:else}
							<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
								<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
							</svg>
							Doğrula
						{/if}
					</button>

					<div class="flex items-center justify-center">
						{#if countdown > 0}
							<span class="text-sm text-gray-500">Yeni kod isteyebilmek için {formatTime(countdown)} bekle</span>
						{:else}
							<button
								type="button"
								onclick={handleSendCode}
								class="text-sm text-primary-400 hover:text-primary-300 flex items-center gap-1 transition-colors"
							>
								<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
									<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/>
								</svg>
								Yeni kod gönder
							</button>
						{/if}
					</div>

					<button
						type="button"
						onclick={handleBackToPhone}
						class="w-full text-sm text-gray-400 hover:text-gray-300 text-center flex items-center justify-center gap-1 transition-colors pt-2"
					>
						<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/>
						</svg>
						Telefon numarasını değiştir
					</button>
				</div>
			{/if}
		</div>

		<!-- Footer -->
		<p class="mt-6 text-center text-sm text-gray-500">
			BerberVakti | KuaförVakti'ne hoş geldiniz
		</p>
	</div>
</div>

<style>
	@keyframes shake {
		0%, 100% { transform: translateX(0); }
		10%, 30%, 50%, 70%, 90% { transform: translateX(-4px); }
		20%, 40%, 60%, 80% { transform: translateX(4px); }
	}
	.animate-shake {
		animation: shake 0.5s ease-in-out;
	}
</style>
