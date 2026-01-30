import RecipeCard from './RecipeCard'

export default function RecipeList({ recipes, onView, onEdit, onDelete }) {
  if (!recipes || recipes.length === 0) {
    return <p>No hay recetas todavía.</p>
  }

  return (
    <div>
      {recipes.map((r) => (
        <RecipeCard
          key={r.id}
          recipe={r}
          onView={onView}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  )
}
