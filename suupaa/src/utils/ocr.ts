import Tesseract from 'tesseract.js'
import type { ReceiptLine } from '../types'

// Lazy-load pdfjs only when needed to keep bundle small
async function extractPdfText(file: File): Promise<string> {
	const pdfjsLib: any = await import('pdfjs-dist')
	const pdfjsWorker: any = await import('pdfjs-dist/build/pdf.worker.min.mjs')
	pdfjsLib.GlobalWorkerOptions.workerSrc = pdfjsWorker

	const arrayBuffer = await file.arrayBuffer()
	const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise
	let fullText = ''
	for (let i = 1; i <= pdf.numPages; i++) {
		const page = await pdf.getPage(i)
		const content = await page.getTextContent()
		const strings = content.items.map((it: any) => it.str)
		fullText += strings.join(' ') + '\n'
	}
	return fullText
}

async function extractImageText(file: File): Promise<string> {
	const { data } = await Tesseract.recognize(file, 'eng')
	return data.text || ''
}

export async function extractTextFromFile(file: File): Promise<string> {
	const isPdf = file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf')
	if (isPdf) return extractPdfText(file)
	return extractImageText(file)
}

const priceRegex = /(?:(?:\$)\s*)?(\d+[\.,]\d{2})$/

export function parseReceiptTextToLines(text: string): ReceiptLine[] {
	return text
		.split(/\r?\n/)
		.map(line => line.trim())
		.filter(Boolean)
		.map((raw, idx) => {
			const match = raw.match(priceRegex)
			let name = raw
			let price: number | undefined
			if (match) {
				price = Number(match[1].replace(',', '.'))
				name = raw.replace(match[0], '').trim().replace(/[\-·]+$/, '').trim()
			}
			return { id: idx + 1, name, price }
		})
		.filter(l => !!l.name && l.name.length > 1)
}