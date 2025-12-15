import { ADD_TODO, TOGGLE_TODO } from "../actions/todoActions";


const defaultState = {
    todos:[
        {
            "text":"Getting at 6 in the morning",
            "completed":true
        },
        {
            "text":"Taking Snoofy to walk",
            "completed":false
        },
        {
            "text":"Making a quick revision",
            "completed":false
        }
    ]
}

const todoSlice = createSlice()

export function todoReducer(state = defaultState, action){

    switch(action.type){
        case ADD_TODO:
            return {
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
                return {
                    ...state,
                    todos:state.todos.map((todo, i) => {
                        if(i == action.index){
                            todo.completed = !todo.completed
                        }
                        return todo
                    })
                }
        default:
            return state        
    }
}