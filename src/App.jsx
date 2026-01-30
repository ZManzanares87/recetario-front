import { useEffect, useState } from 'react'
import { getRecipes, getRecipe, deleteRecipe } from './api/recipes'

import RecipeForm from './components/RecipeForm'
import RecipeList from './components/RecipeList'

export default function App() {
  const [recipes, setRecipes] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [selectedRecipe, setSelectedRecipe] = useState(null)
  const [editingRecipe, setEditingRecipe] = useState(null)

  async function load() {
    try {
      setError('')
      setLoading(true)
      const data = await getRecipes()
      setRecipes(data)
    } catch (e) {
      setError(e.message || 'Error')
    } finally {
      setLoading(false)
    }
  }

  async function handleView(recipe) {
    try {
      setError('')
      const full = await getRecipe(recipe.id)
      setSelectedRecipe(full)
    } catch (e) {
      setError(e.message || 'Error')
    }
  }

  async function handleEdit(recipe) {
    try {
      setError('')
      const full = await getRecipe(recipe.id)
      setEditingRecipe(full)
      setSelectedRecipe(full) // opcional: que el detalle muestre la misma receta
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } catch (e) {
      setError(e.message || 'Error')
    }
  }

  async function handleDelete(id) {
    const ok = confirm('¿Borrar esta receta?')
    if (!ok) return

    try {
      setError('')
      await deleteRecipe(id)

      // Si estabas viendo o editando esa receta, límpialo
      if (selectedRecipe?.id === id) setSelectedRecipe(null)
      if (editingRecipe?.id === id) setEditingRecipe(null)

      await load()
    } catch (e) {
      setError(e.message || 'Error')
    }
  }

  useEffect(() => {
    load()
  }, [])

  return (
    <div style={{ padding: 16, maxWidth: 720 }}>
      <h1>Recetas</h1>

      <RecipeForm
        mode={editingRecipe ? 'edit' : 'create'}
        initialValues={editingRecipe}
        onSaved={async () => {
          setEditingRecipe(null)
          await load()
        }}
        onCancel={() => setEditingRecipe(null)}
      />

      {loading && <p>Cargando...</p>}
      {error && <p style={{ color: 'crimson' }}>{error}</p>}

      {!loading && !error && (
        <RecipeList
          recipes={recipes}
          onView={handleView}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      )}

      {selectedRecipe && (
        <div
          style={{
            marginTop: 24,
            padding: 16,
            border: '1px solid #ccc',
            borderRadius: 8,
            background: '#fafafa',
          }}
        >
          <h2>{selectedRecipe.title}</h2>
          <p style={{ color: '#555' }}>
            Autor: {selectedRecipe.authorName ?? 'Anónimo'}
          </p>

          <h4>Ingredientes</h4>
          <p>{selectedRecipe.ingredients}</p>

          <h4>Pasos</h4>
          <p>{selectedRecipe.steps}</p>
        </div>
      )}
    </div>
  )
}
