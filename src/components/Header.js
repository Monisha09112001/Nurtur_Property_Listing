import React from 'react';
import { LogoutOutlined } from '@ant-design/icons';
import { Button } from 'antd';
import styles from './Header.module.css';

const Header = () => {
  const handleLogout = () => {
    localStorage.removeItem('token');
    window.location.href = '/login';
  };

  return (
    <header className={styles.header}>
      <div className={styles.logo}>Nurtur Properties</div>
      <Button
      style={{background:"white"}}
        type="text"
        icon={<LogoutOutlined style={{ fontSize: 20 }} />}
        onClick={handleLogout}
      />
    </header>
  );
};

export default Header;