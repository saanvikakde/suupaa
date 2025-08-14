import * as Tabs from '@radix-ui/react-tabs'
import type { Location } from '../types'

interface Props {
	value: 'All' | Location
	onChange: (value: 'All' | Location) => void
}

export default function LocationTabs({ value, onChange }: Props) {
	return (
		<Tabs.Root value={value} onValueChange={v => onChange(v as any)} className="w-full">
			<Tabs.List className="mb-3 flex gap-2">
				{(['All', 'Fridge', 'Pantry', 'Freezer'] as const).map(v => (
					<Tabs.Trigger key={v} value={v} className={`rounded px-3 py-1.5 text-sm border ${value === v ? 'bg-olive text-sand border-olive' : 'bg-white text-charcoal border-shell/60 hover:text-olive'}`}>{v}</Tabs.Trigger>
				))}
			</Tabs.List>
		</Tabs.Root>
	)
}