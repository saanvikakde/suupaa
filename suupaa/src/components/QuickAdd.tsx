import { useState } from 'react'
import { useAppStore } from '../store'
import type { Location } from '../types'

export default function QuickAdd() {
	const addItem = useAppStore(s => s.addItem)
	const [name, setName] = useState('')
	const [location, setLocation] = useState<Location>('Fridge')
	const [category, setCategory] = useState('')
	const [price, setPrice] = useState<string>('')
	const [purchaseDate, setPurchaseDate] = useState<string>(new Date().toISOString().slice(0,10))

	async function onSubmit(e: React.FormEvent) {
		e.preventDefault()
		if (!name.trim()) return
		await addItem({
			name: name.trim(),
			category: category.trim() || 'Uncategorized',
			location,
			price: price ? Number(price) : undefined,
			purchaseDate,
		})
		setName('')
		setCategory('')
		setPrice('')
	}

	return (
		<form onSubmit={onSubmit} className="grid grid-cols-1 md:grid-cols-5 gap-2 md:gap-3 items-end">
			<label className="flex flex-col gap-1 text-sm">
				<span className="text-charcoal/80">Name</span>
				<input aria-label="Item name" value={name} onChange={e => setName(e.target.value)} className="rounded border border-shell/60 bg-white px-3 py-2" placeholder="Milk" />
			</label>
			<label className="flex flex-col gap-1 text-sm">
				<span className="text-charcoal/80">Location</span>
				<select aria-label="Location" value={location} onChange={e => setLocation(e.target.value as Location)} className="rounded border border-shell/60 bg-white px-3 py-2">
					<option>Fridge</option>
					<option>Pantry</option>
					<option>Freezer</option>
				</select>
			</label>
			<label className="flex flex-col gap-1 text-sm">
				<span className="text-charcoal/80">Category</span>
				<input aria-label="Category" value={category} onChange={e => setCategory(e.target.value)} className="rounded border border-shell/60 bg-white px-3 py-2" placeholder="Dairy" />
			</label>
			<label className="flex flex-col gap-1 text-sm">
				<span className="text-charcoal/80">Price</span>
				<input aria-label="Price" inputMode="decimal" value={price} onChange={e => setPrice(e.target.value)} className="rounded border border-shell/60 bg-white px-3 py-2" placeholder="3.49" />
			</label>
			<label className="flex flex-col gap-1 text-sm">
				<span className="text-charcoal/80">Purchase date</span>
				<input aria-label="Purchase date" type="date" value={purchaseDate} onChange={e => setPurchaseDate(e.target.value)} className="rounded border border-shell/60 bg-white px-3 py-2" />
			</label>
			<div className="md:col-span-5">
				<button type="submit" className="mt-1 rounded bg-olive px-4 py-2 text-sand hover:bg-sage focus:outline-none focus:ring-2 focus:ring-olive/50">
					Add
				</button>
			</div>
		</form>
	)
}