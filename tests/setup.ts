// Run production SQL unchanged against an isolated SQLite database for each suite.
jest.mock('expo-sqlite', () => ({
  openDatabaseSync: () => {
    const { DatabaseSync } = require('node:sqlite')
    const d = new DatabaseSync(':memory:')
    return {
      execSync: (sql: string) => d.exec(sql),
      getFirstSync: (sql: string, args: unknown[] = []) => d.prepare(sql).get(...args),
      getAllSync: (sql: string, args: unknown[] = []) => d.prepare(sql).all(...args),
      runSync: (sql: string, args: unknown[] = []) => {
        const r = d.prepare(sql).run(...args)
        return { ...r, lastInsertRowId: r.lastInsertRowid }
      },
      withTransactionSync: (fn: () => void) => {
        d.exec('BEGIN')
        try {
          fn()
          d.exec('COMMIT')
        } catch (e) {
          d.exec('ROLLBACK')
          throw e
        }
      },
    }
  },
}))
jest.mock('expo-notifications', () => ({
  setNotificationHandler: jest.fn(),
  SchedulableTriggerInputTypes: { DAILY: 'daily', WEEKLY: 'weekly', DATE: 'date' },
}))
jest.mock('expo-document-picker', () => ({}))
jest.mock('expo-sharing', () => ({}))
jest.mock('expo-file-system', () => ({}))

jest.mock('../src/icons', () => new Proxy({}, { get: () => require('react-native').View }))
