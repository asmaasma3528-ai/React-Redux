import * as Redux from "redux";

let ACTION_TODO = "Action toDo";
let TOGGLE_TODO = "Toggle toDo";

//Action declaration
const actionTodo = (text) => ({text, type:ACTION_TODO});
const toggleTodo = (index) => ({index, type:TOGGLE_TODO});

//default state
const defaultState = {
    todos:[]
};

//reducer function
function reducerTodo(state = defaultState, action){
    switch(action.type){
        case ACTION_TODO:
           return{
            ...state,
            todos:[
                ...state.todos,
                {
                    text:action.text,
                    completed:false
                }
            ]
           }

            case TOGGLE_TODO:
                 return{
                    ...state,
                    todos : state.todos.map((todo, i) => {
                        if(i == action.index){
                            todo.completed = !todo.completed
                        }
                        return todo;
                    })
                 }   

                default : state;
    }
}

const store = Redux.createStore(reducerTodo);

store.dispatch(actionTodo("Going for a walk"));
store.dispatch(actionTodo("Having breakfast at 8:00"));
store.dispatch(toggleTodo(1));
store.dispatch(actionTodo("Having a break"));
store.dispatch(toggleTodo(2));

console.log(store.getState());