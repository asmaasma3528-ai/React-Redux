import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./components/home/home.jsx";

import TodoNotes from "./components/notes/notes.jsx";

import AppTwo from "./App2.jsx";

export default function App(){
  return (
   <BrowserRouter>
   <Routes>

   <Route path = "/"
     element = {<Home />}
    >    
    </Route>

    <Route path = "/todos" element = {<AppTwo />}>

    </Route>

    <Route path = "/notes" element = {<TodoNotes />}>
    </Route>

   </Routes>
   </BrowserRouter>
  )
}