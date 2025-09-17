import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import axios from "axios"

let url = "http://localhost:3002/todo"

let initialState = {
    value: [],
    loading: false,
    error:null
}



export const getTodo = createAsyncThunk("todo/getTodo", async () => {
    let res = await axios.get(url)
    return res.data
})

export const addTodo = createAsyncThunk("todo/addTodo", async (text) => {
    let res = await axios.post(url, {
        title: text,
        checked: false
    })
    return res.data
})

export const check = createAsyncThunk("todo/check", async ([id, checked]) => {
    await axios.patch(url + '/' + id, { checked: !checked })
    return {id,checked : !checked}
})

export const clea = createAsyncThunk("todo/clea", async (id) => {
    await axios.delete(url + "/" + id)
    return id
})

export const clearAll = createAsyncThunk("todo/clearAll", async () => {
    let res = await axios.get(url)
    let delet = res.data.map((todo)=>todo.id)
    await Promise.all(delet.map((id)=> axios.delete(url+"/"+id)))
    // res.data.map(({ id }) => {
    //     axios.delete(url + "/" + id)
    // })
    return res.data
  
})

export const TodoSlice = createSlice({
    name: "todo",
    initialState,
    reducers: {},
    extraReducers: {
        [getTodo.pending]:(state)=>{
            state.loading = true
        },
        [getTodo.fulfilled]: (state, action) => {
            state.loading  = false
            state.value = action.payload
        },
        [addTodo.fulfilled]: (state, action) => {
            state.loading  = false
            state.value.push(action.payload)
        },
        [check.fulfilled]: (state, action) => {
            state.value.find((e) => e.id === action.payload.id).checked = action.payload.checked
        },
        [clea.fulfilled]: (state, action) => {
            const pay=action.payload
         state.value=state.value.filter((e) => e.id !== pay)
        },
        [clearAll.fulfilled]:(state, action) => {
            state.value = []
        },
        [clearAll.rejected]:(state,action)=>{
           state.error = action.payload
        }
    }
})

export const selectTodos = (state) => state.todo.value;
export const selectLoad = (state)=> state.todo.loading
export default TodoSlice.reducer
