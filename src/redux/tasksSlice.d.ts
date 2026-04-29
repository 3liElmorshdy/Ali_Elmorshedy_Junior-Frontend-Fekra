import type { Reducer, UnknownAction } from '@reduxjs/toolkit'

export const addTask: (payload: {
  title: string
  priority?: 'low' | 'medium' | 'high'
}) => UnknownAction
export const toggleComplete: (id: string) => UnknownAction
export const deleteTask: (id: string) => UnknownAction
export const clearCompleted: () => UnknownAction
export const setFilter: (filter: 'all' | 'high' | 'medium' | 'low') => UnknownAction
export const editTask: (payload: {
  id: string
  title?: string
  priority?: 'low' | 'medium' | 'high'
}) => UnknownAction

export const selectAllTasks: (state: unknown) => any[]
export const selectFilter: (state: unknown) => any
export const selectFilteredTasks: (state: unknown) => any[]

declare const reducer: Reducer
export default reducer
