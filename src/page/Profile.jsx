import React, { useState } from 'react'
import { Card, Avatar, Button, Typography } from 'antd'
import { UserOutlined, LogoutOutlined } from '@ant-design/icons'
import supabase from '../utils/supabase'

const { Text, Title } = Typography

const Profile = ({ user }) => {
  const [loading, setLoading] = useState(false)

  const handleLogout = async () => {
    try {
      setLoading(true)
      await supabase.auth.signOut()
      // redirect bebas, contoh:
      window.location.href = '/login'
    } catch (error) {
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="w-full h-full flex items-center justify-center">
    <Card
      style={{ width: 320 }}
      actions={[
        <Button
          danger
          type="primary"
          icon={<LogoutOutlined />}
          loading={loading}
          onClick={handleLogout}
        >
          Logout
        </Button>,
      ]}
    >
      <div style={{ textAlign: 'center' }}>
        <Avatar size={64} icon={<UserOutlined />} />
  
        <Title level={4} style={{ marginBottom: 0 }}>
          {user?.name || 'User'}
        </Title>
  
        <Text type="secondary">{user?.email}</Text>
      </div>
    </Card>
  </div>
  
  )
}

export default Profile
