import { useEffect, useState } from "react"
import './todo.css'
import img from '../todo/img/danial-igdery-FCHlYvR5gJI-unsplash-1536x864.jpg'
import * as React from 'react';
import { useDispatch, useSelector } from "react-redux"
import { addTodo, check, clea, clearAll, getTodo, selectLoad, selectTodos } from "./TodoSlice";
import CircularProgress from '@mui/material/CircularProgress';
import TextField from '@mui/material/TextField';
import Checkbox from '@mui/material/Checkbox';
import DeleteIcon from '@mui/icons-material/Delete';
import { pointer } from "@testing-library/user-event/dist/cjs/pointer/index.js";
import Box from '@mui/material/Box';
import Modal from '@mui/material/Modal';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
const label = { inputProps: { 'aria-label': 'Checkbox demo' } };


const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
};



function Todo() {


    const [open, setOpen] = useState(false);
    const [delet, setDelet] = useState(null);

    const handleOpen = (id) => {
        setDelet(id)
        setOpen(true);

    }
    const handleClose = () => setOpen(false);

    let todo = useSelector(selectTodos)
    let loading = useSelector(selectLoad)
    let dispatch = useDispatch()
    let [text, setText] = useState("")

    useEffect(() => {
        dispatch(getTodo());
    }, []);
    console.log(todo);

    return <div className="parent" style={{
        backgroundImage: `url(${img})`
    }}>
        <div className="top">

            <TextField id="standard-basic" label="Write a plan" variant="standard" value={text} onChange={(e) => {
                setText(e.target.value)
            }} />
            <Button variant="outlined" onClick={() => {
                if (text.trim()) {
                    dispatch(addTodo(text))
                    setText("")
                } else {
                    alert("write text in input")
                }

            }}>Add</Button>
            <Button variant="outlined" onClick={() => {
                dispatch(clearAll())
            }}>Clear All</Button>
             
        </div>

        <div className="bot">

            <div className="load" >{loading && <CircularProgress />}</div>

            {
                todo.map(({ id, title, checked }) => {
                    return <div className="add" key={id}>

                        <Checkbox {...label} checked={checked} onChange={() => {
                            dispatch(check([id, checked]))
                        }} />
                        <div className="child">  {title} </div>


                        <DeleteIcon style={{
                            cursor: pointer
                        }} onClick={() => {
                            if (checked == true) {
                                dispatch(clea(id))
                            }

                            else {
                               handleOpen(id)
                            }
                        }} />


                    </div>
                })
            }

        </div>


    <div>
     
      <Modal
        keepMounted
        open={open}
        onClose={handleClose}
        aria-labelledby="keep-mounted-modal-title"
        aria-describedby="keep-mounted-modal-description"
      >
        <Box sx={style}>
          <Typography id="keep-mounted-modal-title" variant="h6" component="h2">
            Text in a modal
          </Typography>
          <Typography id="keep-mounted-modal-description" sx={{ mt: 2 }}>
          Checked should be true
          </Typography>
        </Box>
      </Modal>
    </div>
    </div>
}
export default Todo
