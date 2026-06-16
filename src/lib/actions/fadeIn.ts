// Svelte action: scroll-driven fade-in animation
// Usage: <div use:fadeIn={{ delay: 200 }}>...</div>

export interface FadeInOptions {
	delay?: number;        // ms
	duration?: number;     // ms
	threshold?: number;    // 0-1
	rootMargin?: string;
	yOffset?: number;      // px
	once?: boolean;
}

export function fadeIn(node: HTMLElement, options: FadeInOptions = {}) {
	const {
		delay = 0,
		duration = 700,
		threshold = 0.15,
		rootMargin = '0px 0px -50px 0px',
		yOffset = 16,
		once = true
	} = options;

	// Initial state
	node.style.opacity = '0';
	node.style.transform = `translateY(${yOffset}px)`;
	node.style.transition = `opacity ${duration}ms cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms, transform ${duration}ms cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms`;
	node.style.willChange = 'opacity, transform';

	const observer = new IntersectionObserver(
		(entries) => {
			entries.forEach((entry) => {
				if (entry.isIntersecting) {
					// Trigger animation
					node.style.opacity = '1';
					node.style.transform = 'translateY(0)';

					if (once) {
						observer.unobserve(node);
					}
				} else if (!once) {
					// Reset for re-entry
					node.style.opacity = '0';
					node.style.transform = `translateY(${yOffset}px)`;
				}
			});
		},
		{ threshold, rootMargin }
	);

	observer.observe(node);

	return {
		destroy() {
			observer.disconnect();
		}
	};
}
