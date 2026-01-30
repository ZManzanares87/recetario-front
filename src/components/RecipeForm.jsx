import { useEffect, useState } from 'react'
import { createRecipe, updateRecipe } from '../api/recipes'

export default function RecipeForm({ mode = 'create', initialValues = null, onSaved, onCancel }) {
  const [title, setTitle] = useState('')
  const [authorName, setAuthorName] = useState('')
  const [ingredients, setIngredients] = useState('')
  const [steps, setSteps] = useState('')
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  // Cuando entras en modo editar, rellena los campos
  useEffect(() => {
    if (mode === 'edit' && initialValues) {
      setTitle(initialValues.title ?? '')
      setAuthorName(initialValues.authorName ?? '')
      setIngredients(initialValues.ingredients ?? '')
      setSteps(initialValues.steps ?? '')
    }

    if (mode === 'create') {
      setTitle('')
      setAuthorName('')
      setIngredients('')
      setSteps('')
    }
  }, [mode, initialValues])

  async function onSubmit(e) {
    e.preventDefault()

    try {
      setError('')
      setSaving(true)

      const payload = { title, authorName, ingredients, steps }

      if (mode === 'edit') {
        await updateRecipe(initialValues.id, payload)
      } else {
        await createRecipe(payload)
      }

      onSaved?.()
    } catch (e) {
      setError(e.message || 'Error')
    } finally {
      setSaving(false)
    }
  }

  return (
    <form onSubmit={onSubmit} style={{ marginBottom: 16 }}>
      <div>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Título"
          required
        />
      </div>

      <div style={{ marginTop: 8 }}>
        <input
          value={authorName}
          onChange={(e) => setAuthorName(e.target.value)}
          placeholder="Autor (Mamá, etc.)"
        />
      </div>

      <div style={{ marginTop: 8 }}>
        <textarea
          value={ingredients}
          onChange={(e) => setIngredients(e.target.value)}
          placeholder="Ingredientes"
          required
          rows={3}
          style={{ width: '100%' }}
        />
      </div>

      <div style={{ marginTop: 8 }}>
        <textarea
          value={steps}
          onChange={(e) => setSteps(e.target.value)}
          placeholder="Pasos"
          required
          rows={4}
          style={{ width: '100%' }}
        />
      </div>

      <div style={{ marginTop: 8, display: 'flex', gap: 8 }}>
        <button type="submit" disabled={saving}>
          {saving ? 'Guardando…' : mode === 'edit' ? 'Guardar cambios' : 'Añadir receta'}
        </button>

        {mode === 'edit' && (
          <button type="button" onClick={onCancel} disabled={saving}>
            Cancelar
          </button>
        )}
      </div>

      {error && <p style={{ color: 'crimson' }}>{error}</p>}
    </form>
  )
}
