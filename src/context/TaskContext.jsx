import { createContext, useReducer, useContext } from "react";

import { tasks as initialTasks,
    projects as initialProjects,
    
} from "../data/mockData";

const TaskContext =  createContext(null);


//Initial application state

const initialState = {
    tasks: initialTasks,
    projects : initialProjects
};

//Reducer function

function taskReducer(state, action){

    switch(action.type){
        case "ADD_TASK":
            return {
                ...state,
                tasks: [action.payload, ...state.tasks]
            };

        case "UPDATE_TASK":
            return{
                ...state,
                tasks: state.tasks.map(task => 
                    task.id === action.payload.id ?
                    action.payload 
                    : task
                )
            };

        case "DELETE_TASK":
            return{
                ...state,
                tasks: state.tasks.filter(
                    task => task.id !== action.payload
                )
            };

            default:
                return state;
    }

}

    //Provider Component

    export function TaskProvider({children}){


        const[state, dispatch] = useReducer(
            taskReducer,
            initialState
        );

        return(
            <TaskContext.Provider
            value={{
                tasks: state.tasks,
                projects: state.projects,
                dispatch
            }}
            
            >
                {children}

                
            </TaskContext.Provider>
        );
    }


    // Custom hook

    export function useTaskContext(){

        const context =  useContext(TaskContext);
        if(!context){
            throw new Error(
                "UseTaskContext must be used inside TaskProvider"
            );
        }
        return context;
    }