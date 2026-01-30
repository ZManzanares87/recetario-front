export default function RecipeCard({ recipe, onView, onEdit, onDelete }) {
  return (
    <div
      style={{
        border: '1px solid #ddd',
        borderRadius: 8,
        padding: 12,
        marginBottom: 12,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: 12,
      }}
    >
      <div>
        <h3 style={{ margin: 0 }}>{recipe.title}</h3>
        <p style={{ margin: '4px 0', color: '#555' }}>
          {recipe.authorName ?? 'Anónimo'}
        </p>
      </div>

      <div style={{ display: 'flex', gap: 8 }}>
        <button
          onClick={() => {
            console.log('CLICK VER CARD', recipe.id)
            onView(recipe)
          }}
        >
          Ver
        </button>
        <button onClick={() => onEdit(recipe)}>Editar</button>
        <button onClick={() => onDelete(recipe.id)}>Borrar</button>
      </div>
    </div>
  )
}
