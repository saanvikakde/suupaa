import { useEffect, useMemo, useState } from 'react'
import { useAppStore } from '../store'
import type { Item, Location } from '../types'
import LocationTabs from './LocationTabs'

function groupByLocation(items: Item[]): Record<Location, Item[]> {
	return items.reduce((acc, item) => {
		(acc[item.location] ||= []).push(item)
		return acc
	}, { Fridge: [], Pantry: [], Freezer: [] } as Record<Location, Item[]>)
}

export default function InventoryList() {
	const { items, loadItems } = useAppStore()
	const [query, setQuery] = useState('')
	const [loc, setLoc] = useState<'All' | Location>('All')
	const [sortBy, setSortBy] = useState<'date' | 'name'>('date')

	useEffect(() => { loadItems() }, [loadItems])

	const filtered = useMemo(() => {
		const q = query.trim().toLowerCase()
		let out = q ? items.filter(i => i.name.toLowerCase().includes(q) || i.category.toLowerCase().includes(q)) : items
		if (loc !== 'All') out = out.filter(i => i.location === loc)
		return [...out].sort((a, b) => sortBy === 'date' ? b.purchaseDate.localeCompare(a.purchaseDate) : a.name.localeCompare(b.name))
	}, [items, query, loc, sortBy])

	const grouped = useMemo(() => groupByLocation(filtered), [filtered])

	return (
		<div className="space-y-6">
			<div className="flex flex-col gap-2">
				<LocationTabs value={loc} onChange={setLoc} />
				<div className="flex items-center gap-3">
					<input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search" className="w-full max-w-sm rounded border border-shell/60 bg-white px-3 py-2" aria-label="Search inventory" />
					<select value={sortBy} onChange={e => setSortBy(e.target.value as any)} className="rounded border border-shell/60 bg-white px-3 py-2">
						<option value="date">Sort: Purchase date</option>
						<option value="name">Sort: Name</option>
					</select>
				</div>
			</div>
			{(['Fridge', 'Pantry', 'Freezer'] as Location[]).map(location => (
				<section key={location} className="rounded-lg border border-shell/60 bg-white">
					<h3 className="border-b border-shell/60 px-4 py-3 font-medium">{location}</h3>
					<ul className="divide-y divide-shell/60">
						{grouped[location].length === 0 ? (
							<li className="px-4 py-3 text-sm text-charcoal/70">No items</li>
						) : (
							grouped[location].map(item => (
								<li key={item.id} className="px-4 py-3 text-sm flex items-center justify-between">
									<span>
										<span className="font-medium">{item.name}</span>
										<span className="text-charcoal/60"> · {item.category}</span>
									</span>
									<span className="text-charcoal/60">{new Date(item.purchaseDate).toLocaleDateString()}</span>
								</li>
							))
						)}
					</ul>
				</section>
			))}
		</div>
	)
}