export function cartReducer(state, action) {
  switch (action.type) {
    case 'add':
      return state.some(i => i.id === action.id)
        ? state.map(i => (i.id === action.id ? { ...i, q: i.q + 1 } : i))
        : [...state, { id: action.id, q: 1 }]
    case 'qty': return state.map(i => (i.id === action.id ? { ...i, q: i.q + action.delta } : i)).filter(i => i.q > 0)
    case 'clear': return []
    default: return state
  }
}
