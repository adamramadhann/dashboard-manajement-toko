import React, { useMemo } from 'react'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from 'recharts'

const dummyProducts = [
  { id: 1, name: 'Produk A', stock: 50 },
  { id: 2, name: 'Produk B', stock: 30 },
  { id: 3, name: 'Produk C', stock: 20 },
  { id: 4, name: 'Produk D', stock: 60 }
]

const dummySales = [
  { id: 1, total_price: 150000 },
  { id: 2, total_price: 275000 },
  { id: 3, total_price: 90000 }
]

const Home = () => {
  // langsung pakai data dummy
  const products = dummyProducts
  const sales = dummySales

  const totalStock = useMemo(
    () => products.reduce((a, b) => a + b.stock, 0),
    [products]
  )

  const totalSales = useMemo(
    () => sales.reduce((a, b) => a + b.total_price, 0),
    [sales]
  )

  return (
    <div className="p-6 space-y-6 h-auto bg-blue-300/20">
      {/* Header */}
      <h1 className="text-2xl font-bold">Dashboard</h1>

      {/* Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card title="Total Produk" value={products.length} />
        <Card title="Total Stock" value={totalStock} />
        <Card title="Total Penjualan" value={`Rp ${totalSales.toLocaleString('id-ID')}`} />
      </div>

      {/* Chart */}
      <div className="bg-white p-4 rounded-lg shadow">
        <h2 className="font-semibold mb-4">Stock Produk</h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={products}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="stock" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

const Card = ({ title, value }) => (
  <div className="bg-white p-4 rounded-lg shadow">
    <p className="text-sm text-gray-500">{title}</p>
    <p className="text-2xl font-bold">{value}</p>
  </div>
)

export default Home
