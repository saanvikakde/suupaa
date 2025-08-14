import Dexie, { type Table } from 'dexie'
import type { Item, Receipt, ReceiptLine } from './types'

export class SuupaaDB extends Dexie {
	items!: Table<Item, number>
	receipts!: Table<Receipt, number>
	receiptLines!: Table<ReceiptLine, number>

	constructor() {
		super('suupaa-db')
		this.version(1).stores({
			items: '++id, name, category, location, purchaseDate, createdAt, updatedAt',
			receipts: '++id, purchasedAt, store',
			receiptLines: '++id, receiptId, name, category',
		})
	}
}

export const db = new SuupaaDB()