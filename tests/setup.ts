import '@testing-library/jest-dom';

jest.mock('next/navigation', () => ({
	useRouter() {
		return {
			push: jest.fn(),
			replace: jest.fn(),
			prefetch: jest.fn(),
			back: jest.fn(),
			forward: jest.fn(),
			refresh: jest.fn(),
		};
	},
	usePathname() {
		return '/';
	},
	useSearchParams() {
		return new URLSearchParams();
	},
}));

process.env['NEXTAUTH_SECRET'] = 'test-secret';
process.env['NEXTAUTH_URL'] = 'http://localhost:3000';
