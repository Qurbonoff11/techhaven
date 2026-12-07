import { ORDER_FLOW } from '../constants'

export function ordersReducer(state, action) {
  switch (action.type) {
    case 'add': return [action.order, ...state]
    case 'advance': return state.map(o => (o.id === action.id ? { ...o, status: ORDER_FLOW[o.status] } : o))
    default: return state
  }
}
