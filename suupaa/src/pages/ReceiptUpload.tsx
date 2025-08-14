import { useState } from 'react'
import { useAppStore } from '../store'
import type { Location } from '../types'
import { extractTextFromFile, parseReceiptTextToLines } from '../utils/ocr'
import { toast } from 'sonner'

export default function ReceiptUploadPage() {
	const addItem = useAppStore(s => s.addItem)
	const [previewUrl, setPreviewUrl] = useState<string | null>(null)
	const [fileName, setFileName] = useState<string>('')
	const [loading, setLoading] = useState<boolean>(false)
	const [purchaseDate, setPurchaseDate] = useState<string>(new Date().toISOString().slice(0,10))
	const [location, setLocation] = useState<Location>('Fridge')
	const [rows, setRows] = useState<Array<{ id: number; selected: boolean; name: string; price?: number; category: string }>>([])

	async function onFileChange(e: React.ChangeEvent<HTMLInputElement>) {
		const selected = e.target.files?.[0]
		if (!selected) return
		setFileName(selected.name)
		setPreviewUrl(selected.type.startsWith('image/') ? URL.createObjectURL(selected) : null)
		setLoading(true)
		try {
			const text = await extractTextFromFile(selected)
			const lines = parseReceiptTextToLines(text)
			setRows(lines.map(l => ({ id: l.id!, selected: true, name: l.name, price: l.price, category: 'Uncategorized' })))
		} catch (err) {
			console.error(err)
			toast.error('Failed to read receipt')
		} finally {
			setLoading(false)
		}
	}

	function updateRow(id: number, patch: Partial<{ selected: boolean; name: string; price?: number; category: string }>) {
		setRows(prev => prev.map(r => r.id === id ? { ...r, ...patch } : r))
	}

	async function saveItems() {
		const toSave = rows.filter(r => r.selected && r.name.trim())
		if (toSave.length === 0) {
			toast.message('Nothing to save')
			return
		}
		for (const r of toSave) {
			await addItem({
				name: r.name.trim(),
				category: r.category || 'Uncategorized',
				location,
				price: r.price,
				purchaseDate,
			})
		}
		toast.success(`Added ${toSave.length} item${toSave.length > 1 ? 's' : ''}`)
		setRows([])
		setPreviewUrl(null)
		setFileName('')
	}

	return (
		<div className="space-y-4">
			<h1 className="text-2xl font-semibold">Receipt upload</h1>
			<div className="flex flex-col gap-3 rounded-lg border border-shell/60 bg-white p-4">
				<div className="flex flex-col gap-3 md:flex-row md:items-end">
					<label className="flex flex-col gap-1 text-sm">
						<span className="text-charcoal/80">Receipt file</span>
						<input type="file" accept="image/*,application/pdf" onChange={onFileChange} aria-label="Upload receipt" />
						{fileName && <span className="text-xs text-charcoal/60">{fileName}</span>}
					</label>
					<label className="flex flex-col gap-1 text-sm">
						<span className="text-charcoal/80">Purchase date</span>
						<input type="date" value={purchaseDate} onChange={e => setPurchaseDate(e.target.value)} className="rounded border border-shell/60 bg-white px-3 py-2" />
					</label>
					<label className="flex flex-col gap-1 text-sm">
						<span className="text-charcoal/80">Location</span>
						<select value={location} onChange={e => setLocation(e.target.value as Location)} className="rounded border border-shell/60 bg-white px-3 py-2">
							<option>Fridge</option>
							<option>Pantry</option>
							<option>Freezer</option>
						</select>
					</label>
					<div className="md:ml-auto">
						<button disabled={rows.length === 0 || loading} onClick={saveItems} className="rounded bg-olive px-4 py-2 text-sand hover:bg-sage disabled:opacity-50">Save items</button>
					</div>
				</div>
				{loading && <div className="text-sm text-charcoal/70">Scanning receipt…</div>}
				{previewUrl && (
					<div className="rounded border border-shell/60 p-3">
						<h2 className="mb-2 font-medium">Preview</h2>
						<img src={previewUrl} alt="Receipt preview" className="max-h-96 w-auto rounded" />
					</div>
				)}
				{rows.length > 0 && (
					<div className="overflow-x-auto">
						<table className="w-full text-sm">
							<thead>
								<tr className="border-b border-shell/60 text-left">
									<th className="px-2 py-2"><span className="sr-only">Select</span></th>
									<th className="px-2 py-2">Name</th>
									<th className="px-2 py-2">Category</th>
									<th className="px-2 py-2">Price</th>
								</tr>
							</thead>
							<tbody>
								{rows.map(r => (
									<tr key={r.id} className="border-b border-shell/40">
										<td className="px-2 py-2 align-middle">
											<input type="checkbox" checked={r.selected} onChange={e => updateRow(r.id, { selected: e.target.checked })} aria-label={`Select ${r.name}`} />
										</td>
										<td className="px-2 py-2">
											<input value={r.name} onChange={e => updateRow(r.id, { name: e.target.value })} className="w-full rounded border border-shell/60 bg-white px-2 py-1" />
										</td>
										<td className="px-2 py-2">
											<input value={r.category} onChange={e => updateRow(r.id, { category: e.target.value })} className="w-full rounded border border-shell/60 bg-white px-2 py-1" />
										</td>
										<td className="px-2 py-2">
											<input inputMode="decimal" value={r.price ?? ''} onChange={e => updateRow(r.id, { price: e.target.value ? Number(e.target.value) : undefined })} className="w-28 rounded border border-shell/60 bg-white px-2 py-1" />
										</td>
									</tr>
								))}
							</tbody>
						</table>
					</div>
				)}
			</div>
		</div>
	)
}