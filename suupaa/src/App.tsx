import { Route, Routes, Link, NavLink } from 'react-router-dom'
import QuickAdd from './components/QuickAdd'
import InventoryList from './components/InventoryList'
import ActivityLog from './components/ActivityLog'
import { Toaster } from 'sonner'

function Layout() {
	return (
		<div className="min-h-screen bg-sand text-charcoal">
			<header className="sticky top-0 z-10 border-b border-shell/60 bg-sand/90 backdrop-blur">
				<div className="mx-auto max-w-5xl px-4 py-3 flex items-center gap-4">
					<Link to="/" className="font-semibold tracking-wide text-olive">Suupaa</Link>
					<nav className="ml-auto flex gap-3 text-sm">
						<NavLink to="/" className={({ isActive }) => `px-2 py-1 rounded ${isActive ? 'text-sand bg-olive' : 'hover:text-olive'}`}>Dashboard</NavLink>
						<NavLink to="/inventory" className={({ isActive }) => `px-2 py-1 rounded ${isActive ? 'text-sand bg-olive' : 'hover:text-olive'}`}>Inventory</NavLink>
						<NavLink to="/receipt" className={({ isActive }) => `px-2 py-1 rounded ${isActive ? 'text-sand bg-olive' : 'hover:text-olive'}`}>Upload</NavLink>
					</nav>
				</div>
			</header>
			<main className="mx-auto max-w-5xl px-4 py-6">
				<Routes>
					<Route index element={<Dashboard />} />
					<Route path="inventory" element={<Inventory />} />
					<Route path="receipt" element={<ReceiptUpload />} />
				</Routes>
			</main>
			<Toaster position="top-right" richColors />
		</div>
	)
}

function Dashboard() {
	return (
		<div className="space-y-6">
			<div>
				<h1 className="text-2xl font-semibold">Welcome back</h1>
				<p className="text-charcoal/70">Track what is in your kitchen. Upload a receipt or add items manually.</p>
			</div>
			<section className="rounded-lg border border-shell/60 bg-white p-4">
				<h2 className="mb-3 text-lg font-medium">Quick add</h2>
				<QuickAdd />
			</section>
			<ActivityLog />
		</div>
	)
}

function Inventory() {
	return (
		<div className="space-y-4">
			<h1 className="text-2xl font-semibold">Inventory</h1>
			<InventoryList />
		</div>
	)
}

import ReceiptUploadPage from './pages/ReceiptUpload'

function ReceiptUpload() {
	return <ReceiptUploadPage />
}

export default function App() {
	return <Layout />
}
