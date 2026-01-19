import React, { useEffect, useState } from 'react'
import {
  Table,
  Button,
  Modal,
  Form,
  InputNumber,
  Space,
  Select,
  Tag,
  message,
} from 'antd'
import supabase from '../utils/supabase'

const SalesPage = () => {
  const [sales, setSales] = useState([])
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(false)
  const [open, setOpen] = useState(false)
  const [submitLoading, setSubmitLoading] = useState(false)
  const [form] = Form.useForm()

  useEffect(() => {
    fetchSales()
    fetchProducts()
  }, [])

  // ================= FETCH =================
  const fetchSales = async () => {
    setLoading(true)

    const { data, error } = await supabase
      .from('sales_penjualan')
      .select(`
        id,
        type,
        quantity,
        price_at_sale,
        total_price,
        created_at,
        product:product_id (
          name
        )
      `)
      .order('created_at', { ascending: false })

    if (!error) setSales(data || [])
    setLoading(false)
  }

  const fetchProducts = async () => {
    const { data } = await supabase
      .from('product')
      .select('id, name, price, stock')
      .eq('is_active', true)

    setProducts(data || [])
  }

  // ================= CREATE =================
  const handleAddSale = async () => {
    try {
      setSubmitLoading(true)

      const values = await form.validateFields()
      const product = products.find(p => p.id === values.product_id)

      if (!product) return

      // hitung stock baru
      const newStock =
        values.type === 'IN'
          ? product.stock + values.quantity
          : product.stock - values.quantity

      if (newStock < 0) {
        return message.error('Stock tidak mencukupi')
      }

      // insert stock movement
      await supabase.from('sales_penjualan').insert({
        product_id: values.product_id,
        type: values.type,
        quantity: values.quantity,
        price_at_sale: values.type === 'OUT' ? product.price : null,
        total_price:
          values.type === 'OUT'
            ? product.price * values.quantity
            : null,
      })

      // update stock product
      await supabase
        .from('product')
        .update({ stock: newStock })
        .eq('id', product.id)

      message.success('Transaksi berhasil')
      form.resetFields()
      setOpen(false)
      fetchSales()
      fetchProducts()
    } catch (error) {
      console.error(error)
      message.error('Terjadi kesalahan')
    } finally {
      setSubmitLoading(false)
    }
  }

  // ================= TABLE =================
  const columns = [
    {
      title: 'No',
      width: 50,
      align: 'center',
      render: (_, __, index) => index + 1,
    },
    {
      title: 'Produk',
      dataIndex: ['product', 'name'],
      align: 'center',
    },
    {
      title: 'Tipe',
      dataIndex: 'type',
      align: 'center',
      render: type =>
        type === 'IN' ? (
          <Tag color="green">MASUK</Tag>
        ) : (
          <Tag color="red">KELUAR</Tag>
        ),
    },
    {
      title: 'Qty',
      dataIndex: 'quantity',
      align: 'center',
    },  
    {
      title: 'Tanggal',
      dataIndex: 'created_at',
      align: 'center',
      render: value =>
        new Date(value).toLocaleString(),
    },
  ]

  return (
    <div style={{ padding: 24 }}>
      <Space style={{ marginBottom: 16 }}>
        <Button type="primary" onClick={() => setOpen(true)}>
          Tambah Transaksi Stock
        </Button>
      </Space>

      <Table
        rowKey="id"
        columns={columns}
        dataSource={sales}
        loading={loading}
      />

      {/* ================= MODAL ================= */}
      <Modal
        title="Transaksi Stock"
        open={open}
        onCancel={() => setOpen(false)}
        onOk={handleAddSale}
        confirmLoading={submitLoading}
        okText="Simpan"
      >
        <Form layout="vertical" form={form}>
          <Form.Item
            label="Produk"
            name="product_id"
            rules={[{ required: true }]}
          >
            <Select placeholder="Pilih produk">
              {products.map(product => (
                <Select.Option key={product.id} value={product.id}>
                  {product.name} (Stock: {product.stock})
                </Select.Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item
            label="Tipe Transaksi"
            name="type"
            rules={[{ required: true }]}
          >
            <Select placeholder="Pilih tipe">
              <Select.Option value="IN">
                Barang Masuk
              </Select.Option>
              <Select.Option value="OUT">
                Barang Keluar
              </Select.Option>
            </Select>
          </Form.Item>

          <Form.Item
            label="Quantity"
            name="quantity"
            rules={[{ required: true }]}
          >
            <InputNumber min={1} style={{ width: '100%' }} />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  )
}

export default SalesPage
