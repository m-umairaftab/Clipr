import { createReducer } from '@reduxjs/toolkit'
import { changeLang } from './actions'
import { TLanguageState } from './type'

const initialState: TLanguageState = {
  lang: 'en',
}

export const languageReducer = createReducer(initialState, builder =>
  builder.addCase(changeLang, (state, { payload }) => {
    state.lang = payload
  })
)
