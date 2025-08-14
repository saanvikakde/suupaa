import { create } from 'zustand'
import dayjs from 'dayjs'
import { db } from './db'
import type { Item, Location } from './types'

export interface FiltersState {
	query: string
	category: string | null
	location: Location | null
	fromDate: string | null
	toDate: string | null
}

interface AppState {
	items: Item[]
	filters: FiltersState
	loadItems: () => Promise<void>
	addItem: (partial: Omit<Item, 'id' | 'createdAt' | 'updatedAt'>) => Promise<Item>
}

export const useAppStore = create<AppState>((set, get) => ({
	items: [],
	filters: { query: '', category: null, location: null, fromDate: null, toDate: null },
	loadItems: async () => {
		const items = await db.items.orderBy('purchaseDate').reverse().toArray()
		set({ items })
	},
	addItem: async (partial) => {
		const timestamp = dayjs().toISOString()
		const id = await db.items.add({ ...partial, createdAt: timestamp, updatedAt: timestamp })
		const item = { id, ...partial, createdAt: timestamp, updatedAt: timestamp }
		set({ items: [item, ...get().items] })
		return item
	},
}))