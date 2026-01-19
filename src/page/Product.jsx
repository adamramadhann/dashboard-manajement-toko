import React, { useEffect, useState } from 'react'
import { Table, Button, Modal, Form, Input, InputNumber, Space, Select } from 'antd'
import supabase from '../utils/supabase'
import { Option } from 'antd/es/mentions'


const ProductPage = () => {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(false)
  const [open, setOpen] = useState(false)
  const [openModalEdited, setOpenModalEdited] = useState(false)
  const [submitLoading, setSubmitLoading] = useState(false)
  const [deletedLoading, setDeletedLoading] = useState(false)
  const [form] = Form.useForm()

  useEffect(() => {
    fetchProducts()
  }, [])

  const fetchProducts = async () => {
    setLoading(true)
    const { data } = await supabase
      .from('product')
      .select('*')
      .order('created_at', { ascending: false })
      console.log('ini product: ', data)
    setProducts(data || [])
    setLoading(false)
  }

  const handleAddProduct = async (id) => {
    if(openModalEdited) {
      const values = await form.validateFields()
      await supabase.from('product').update({
        name: values.name,
        price: values.price,
        stock: values.stock,
        is_active: values.is_active,
      }).eq(id)
    } else {
      setSubmitLoading(true)
    const values = await form.validateFields()

    await supabase.from('product').insert({
      name: values.name,
      price: values.price,
      stock: values.stock,
      is_active: values.is_active,
    })

    form.resetFields()
    setOpen(false)
    fetchProducts()
    setSubmitLoading(false)
    }
  }

  const handleDeletedProduct = async (id) => {
    if(!confirm('apakah anda ingin menghapus product', id)) return
    try {
    setDeletedLoading(true);
    
    await supabase.from('product').delete().eq('id', id);
    fetchProducts();
    alert('product berhsil di hapus');
    } catch (error) {
      alert('product gagal di hapus', error.message);
    }
  };

  const columns = [
    {
      title: 'No',
      width:50,
      align: 'center',
      render: (_, __, index) => index + 1,
    },
    {
      title: 'Nama Produk',
      align: 'center',
      dataIndex: 'name',
    },
    {
      title: 'Harga',
      align: 'center',
      dataIndex: 'price',
      render: (value) => `Rp ${value?.toLocaleString()}`,
    },
    {
      title: 'Stock',
      align: 'center',
      dataIndex: 'stock',
    },
    {
      title: 'Info Products',
      align: 'center',
      dataIndex: 'is_active',
      render: (e) => handleIsActiveProduct(e) 
    },
    {
      title: 'Action',
      align: 'center',
      width:150,
      render: (_, data) => {
        return (
          <div className='flex items-center gap-3'>
            <Button onClick={() => handleDeletedProduct(data.id)} variant='outlined' color='red' type='primary' className='text-red-500'>Hapus</Button>
            <Button onClick={() =>{setOpenModalEdited(true);  handleAddProduct(data.id)}} type='primary'>Perbarui</Button>
          </div>
        )
      },
    },
  ]

  const handleIsActiveProduct = (data) => {
    if(data === true) return 'Tersedia';
    if(data === false) return 'Belum Tersedia';
    return 'Belum Terdaftar';
  } 

  return (
    <div style={{ padding: 24 }}>
      <Space style={{ marginBottom: 16 }}>
        <Button type="primary" onClick={() => setOpen(true)}>
          Tambah Produk
        </Button>
      </Space>

      <Table
        rowKey="id"
        columns={columns}
        dataSource={products}
        loading={loading}
      />

      <Modal
        title="Tambah Produk"
        open={open}
        onCancel={() => setOpen(false)}
        onOk={handleAddProduct}
        okText="Simpan"
        confirmLoading={submitLoading}
      >
        <Form layout="vertical" form={form}>
          <Form.Item
            label="Nama Produk"
            name="name"
            rules={[{ required: true, message: 'Nama produk wajib diisi' }]}
          >
            <Input placeholder='Masukan nama product' />
          </Form.Item>

          <Form.Item
            label="Info Product"
            name="is_active"
            rules={[{ required: true, message: 'Nama produk wajib diisi' }]}
          >
            <Select placeholder='pilih info product yang sesuai'>
              <Option value={true}>Tersedia</Option>
              <Option value={false}>Belum Tersedia</Option>
            </Select>
          </Form.Item>

          <Form.Item
            label="Harga"
            name="price"
            rules={[{ required: true, message: 'Harga wajib diisi' }]}
          >
            <InputNumber
              placeholder='Masukan harga product'
              style={{ width: '100%' }}
              min={0}
              formatter={(value) =>
                `Rp ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, '.')
              }
              parser={(value) =>
                Number(value?.replace(/[^\d]/g, ''))
              }
            />
          </Form.Item>

          <Form.Item
            label="Stock"
            name="stock"
            rules={[{ required: true, message: 'Stock wajib diisi' }]}
          >
            <InputNumber placeholder='Masukan stock product' style={{ width: '100%' }} min={0} />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  )
}

export default ProductPage
