import { useEffect } from 'react'
import { useAppStore } from '../store'

export default function ActivityLog() {
	const { items, loadItems } = useAppStore()
	useEffect(() => { loadItems() }, [loadItems])
	const recent = [...items].sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || '')).slice(0, 10)
	return (
		<div className="rounded-lg border border-shell/60 bg-white">
			<h2 className="border-b border-shell/60 px-4 py-3 text-lg font-medium">Recent activity</h2>
			<ul className="divide-y divide-shell/60">
				{recent.length === 0 ? (
					<li className="px-4 py-3 text-sm text-charcoal/70">No recent items</li>
				) : recent.map(i => (
					<li key={i.id} className="px-4 py-3 text-sm flex items-center justify-between">
						<span className="font-medium">{i.name}</span>
						<span className="text-charcoal/60">{new Date(i.purchaseDate).toLocaleDateString()}</span>
					</li>
				))}
			</ul>
		</div>
	)
}