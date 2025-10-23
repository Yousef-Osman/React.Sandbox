import { Routes, Route } from 'react-router-dom';
import { Home } from '../pages/Home';
import { ProductList } from '../features/products/pages/ProductList';
import { OrderList } from '../features/Orders/pages/OrderList';
import CreateOrder from '../features/Orders/pages/CreateOrder';

const AppRoutes = () => (
    <Routes>
        <Route path={'/'} element={<Home />} />
        <Route path={'/products'} element={<ProductList />} />
        <Route path={'/orders'} element={<OrderList />} />
        <Route path={'/orders/create'} element={<CreateOrder />} />
    </Routes>
);

export default AppRoutes;
