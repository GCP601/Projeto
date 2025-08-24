import React, { useState } from 'react'
import type { Product } from '../types/Product'

type Props = {
  product: Product
  onSave: (id: number, data: Partial<Product>) => Promise<void>
  onDelete: (id: number) => Promise<void>
}

const ProductCard: React.FC<Props> = ({ product, onSave, onDelete }) => {
  const [editMode, setEditMode] = useState(false)
  const [form, setForm] = useState({
    name: product.name,
    category: product.category,
    price: product.price,
    description: product.description,
    pictureUrl: product.pictureUrl,
  })
  const [saving, setSaving] = useState(false)
  const [deleting, setDeleting] = useState(false)

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const { name, value } = e.target
    setForm((f) => ({
      ...f,
      [name]: name === 'price' ? Number(value) : value,
    }))
  }

  async function handleSave() {
    setSaving(true)
    try {
      // Seu back, pelo exemplo, aceita atualizar name/description aqui.
      // Se o back exigir rotas separadas, você pode separar chamadas aqui.
      await onSave(product.id, {
        name: form.name,
        category: form.category,
        price: form.price,
        description: form.description,
        pictureUrl: form.pictureUrl,
      })
      setEditMode(false)
    } finally {
      setSaving(false)
    }
  }

  async function handleDelete() {
    const ok = window.confirm('Você quer mesmo excluir este produto?')
    if (!ok) return
    setDeleting(true)
    try {
      await onDelete(product.id)
    } finally {
      setDeleting(false)
    }
  }

  return (
    <div style={{ border: '1px solid #ddd', borderRadius: 8, padding: 16, marginBottom: 12 }}>
      {!editMode ? (
        <>
          <p><strong>Código:</strong> {product.id}</p>
          <p><strong>Nome:</strong> {product.name}</p>
          <p><strong>Categoria:</strong> {product.category}</p>
          <p><strong>Preço:</strong> R$ {product.price.toFixed(2)}</p>
          <p><strong>Descrição:</strong> {product.description}</p>

          <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
            <button onClick={() => setEditMode(true)}>Editar</button>
            <button onClick={handleDelete} disabled={deleting}>
              {deleting ? 'Excluindo...' : 'Excluir'}
            </button>
          </div>
        </>
      ) : (
        <>
          <p><strong>Código:</strong> {product.id}</p>
          <div style={{ display: 'grid', gap: 8 }}>
            <label>
              Nome:
              <input name="name" value={form.name} onChange={handleChange} />
            </label>
            <label>
              Categoria:
              <input name="category" value={form.category} onChange={handleChange} />
            </label>
            <label>
              Preço:
              <input name="price" type="number" step="0.01" value={form.price} onChange={handleChange} />
            </label>
            <label>
              Descrição:
              <textarea name="description" value={form.description} onChange={handleChange} />
            </label>
            <label>
              Imagem (URL):
              <input name="pictureUrl" value={form.pictureUrl} onChange={handleChange} />
            </label>
          </div>

          <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
            <button onClick={handleSave} disabled={saving}>
              {saving ? 'Salvando...' : 'Salvar'}
            </button>
            <button onClick={() => { setEditMode(false); setForm({
              name: product.name, category: product.category, price: product.price,
              description: product.description, pictureUrl: product.pictureUrl }) }}>
              Cancelar
            </button>
          </div>
        </>
      )}
    </div>
  )
}

export default ProductCard
