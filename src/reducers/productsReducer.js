export function productsReducer(state, action) {
  switch (action.type) {
    case 'save': {
      const { product } = action
      return product.id ? state.map(p => (p.id === product.id ? product : p)) : [{ ...product, id: Date.now() }, ...state]
    }
    case 'delete': return state.filter(p => p.id !== action.id)
    case 'reduceStock':
      return state.map(p => {
        const line = action.lines.find(l => l.id === p.id)
        return line ? { ...p, stock: Math.max(0, p.stock - line.q) } : p
      })
    default: return state
  }
}
