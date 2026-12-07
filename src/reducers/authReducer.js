import { ADMIN_ACCOUNT } from '../constants'

export const initialAuth = { users: [ADMIN_ACCOUNT], user: null }
export const publicUser = ({ password, ...rest }) => rest

export function authReducer(state, action) {
  switch (action.type) {
    case 'register': return { users: [...state.users, action.user], user: publicUser(action.user) }
    case 'login': return { ...state, user: publicUser(action.user) }
    case 'logout': return { ...state, user: null }
    default: return state
  }
}
