import { useState } from 'react'
import { NavLink } from 'react-router-dom';

export const OrderList = () => {
    // const products = useSelector((state: RootState) => state.products);
    const [searchTerm, setSearchTerm] = useState('');
    const [categoryFilter, setCategoryFilter] = useState('');
    // const categories = ['All', ...Array.from(new Set(products.map(p => p.category)))];

    return (
        <div className="">
            <div className="max-w-7xl mx-auto px-4 py-8">
                <div className="mb-8">
                    <h1 className="text-4xl font-bold text-gray-900 mb-2">Orders</h1>
                    <p className="text-gray-600">Manage your order list</p>
                </div>

                <div className="bg-white rounded-lg shadow-md p-6 mb-6">
                    <div className="flex flex-col md:flex-row gap-4 mb-4">
                        <input
                            type="text"
                            placeholder="Search products..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="flex-1 px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />

                        <select
                            value={categoryFilter}
                            onChange={(e) => setCategoryFilter(e.target.value)}
                            className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        >
                            {/* {categories.map(cat => (
                                <option key={cat} value={cat}>{cat}</option>
                            ))} */}
                        </select>

                        <NavLink to="/orders/create"
                            className="bg-green-600 text-white py-2 px-6 rounded-md hover:bg-green-700 transition-colors font-medium whitespace-nowrap">
                            Cretae Order
                        </NavLink>
                    </div>

                    <p className="text-sm text-gray-600">
                        {/* Showing {filteredProducts.length} of {products.length} products */}
                    </p>
                </div>

                {/* {filteredProducts.length === 0 ? (
                    <div className="bg-white rounded-lg shadow-md p-12 text-center">
                        <p className="text-gray-500 text-lg">No products found</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredProducts.map(product => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                )} */}
            </div>

        </div>
    )
}
