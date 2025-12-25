import {createSlice, type PayloadAction} from "@reduxjs/toolkit";

const messageSlice = createSlice({
    name: 'message',
    initialState: 'Enter city name',
    reducers: {
        setMessage: (_state, action: PayloadAction<string>) => action.payload,
    }
})

export const {setMessage} = messageSlice.actions;
export default messageSlice.reducer;
