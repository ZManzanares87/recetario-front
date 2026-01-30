const API_URL = 'http://localhost:3000'

export async function getRecipes() {
  const res = await fetch(`${API_URL}/recipes`)
  if (!res.ok) throw new Error('Error cargando recetas')
  return res.json()
}

export async function getRecipe(id) {
  console.log('LLAMANDO getRecipe con id:', id)

  const res = await fetch(`${API_URL}/recipes/${id}`)
  if (!res.ok) throw new Error('Error cargando receta')
  return res.json()
}

export async function createRecipe(data) {
  const res = await fetch(`${API_URL}/recipes`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
  if (!res.ok) throw new Error('Error creando receta')
  return res.json()
}

export async function updateRecipe(id, data) {
  const res = await fetch(`${API_URL}/recipes/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
  if (!res.ok) throw new Error('Error editando receta')
  return res.json()
}

export async function deleteRecipe(id) {
  const res = await fetch(`${API_URL}/recipes/${id}`, {
    method: 'DELETE',
  })
  if (!res.ok) throw new Error('Error borrando receta')
  return true
}
