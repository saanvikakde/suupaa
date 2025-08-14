/** @type {import('tailwindcss').Config} */
export default {
	content: [
		'./index.html',
		'./src/**/*.{ts,tsx,js,jsx}',
	],
	theme: {
		extend: {
			colors: {
				sand: '#FAF8F3',
				shell: '#EDE6DA',
				olive: '#6F8F72',
				sage: '#9BB788',
				terracotta: '#C46A49',
				charcoal: '#2E2E2E',
			},
		},
	},
	plugins: [],
}