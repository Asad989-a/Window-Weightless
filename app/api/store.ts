type Store = {
  leaderboard: { username: string; score: number; date: string }[]
  feedback: { id: string; name: string; message: string; date: string }[]
  users: { id: string; username: string; passwordHash: string; admin?: boolean }[]
}

const store: Store = {
  leaderboard: [],
  feedback: [],
  users: [],
}

export function getStore() {
  return store
}
