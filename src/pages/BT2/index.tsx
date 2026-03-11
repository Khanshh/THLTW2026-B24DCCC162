import { Tabs } from 'antd';
import Products from './Products';
import Orders from './Orders';

export default function BT2Page() {
  return (
    <Tabs
      defaultActiveKey="products"
      items={[
        { key: 'products', label: 'Quản lý Sản phẩm', children: <Products /> },
        { key: 'orders', label: 'Quản lý Đơn hàng', children: <Orders /> },
      ]}
    />
  );
}
