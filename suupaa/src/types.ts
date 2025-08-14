export type Location = 'Fridge' | 'Pantry' | 'Freezer'

export interface Item {
	id?: number
	name: string
	category: string
	location: Location
	price?: number
	purchaseDate: string
	createdAt: string
	updatedAt: string
}

export interface Receipt {
	id?: number
	imageUrl: string
	store?: string
	purchasedAt?: string
	rawText: string
}

export interface ReceiptLine {
	id?: number
	receiptId?: number
	name: string
	price?: number
	category?: string
	mappedItemId?: number
}