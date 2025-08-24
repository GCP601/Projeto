import React, { useEffect, useState } from "react";
import { api } from "../api";

interface Product {
  id: number;
  name: string;
  price: number;
}

const ProductList: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [searchId, setSearchId] = useState<string>("");

  // Buscar todos os produtos
  const loadAll = async () => {
    try {
      const response = await api.get<Product[]>("/products");
      setProducts(response.data);
      setError(null);
    } catch (err) {
      console.error("Erro ao carregar produtos:", err);
      setError("Não foi possível carregar os produtos.");
    }
  };

  // Buscar produto por ID
  const handleSearch = async () => {
    if (!searchId) return;

    try {
      const response = await api.get<Product>(`/products/${searchId}`);
      setProducts([response.data]);
      setError(null);
    } catch (err) {
      console.error("Erro na busca por ID:", err);
      setError(`Produto com ID ${searchId} não encontrado.`);
    }
  };

  useEffect(() => {
    loadAll();
  }, []);

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-2">Lista de Produtos</h2>

      <div className="mb-4 flex gap-2">
        <input
          type="text"
          value={searchId}
          onChange={(e) => setSearchId(e.target.value)}
          placeholder="Buscar por ID"
          className="border p-2"
        />
        <button onClick={handleSearch} className="bg-blue-500 text-white px-4 py-2 rounded">
          Buscar
        </button>
        <button onClick={loadAll} className="bg-gray-500 text-white px-4 py-2 rounded">
          Resetar
        </button>
      </div>

      {error && <p className="text-red-500">{error}</p>}

      <ul className="space-y-2">
        {products.map((p) => (
          <li key={p.id} className="border p-2 rounded">
            <strong>{p.name}</strong> - R$ {p.price.toFixed(2)}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ProductList;
