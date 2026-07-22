import {create} from 'zustand';
import {persist} from 'zustand/middleware';


    
const useStore = create(persist((set,get) => ({
        id : 0,
        tasks : [],
        addTask : (newTask) => {
            set({
                tasks : [...get().tasks,newTask],
                id : get().id + 1,
            })
            console.log('task added successfully.',get().tasks);
        },
        inprogressTasks : () => {
            return (get().tasks.filter(task => task.status === 'inprogress')).length;
        },
        changeTaskStatus : (taskId,currentStatus) => {
            console.log(taskId,currentStatus);  
            set({
                tasks : get().tasks.map(task => {
                    if(task.id === taskId && task.status === currentStatus) {
                        if(currentStatus === 'todo'){
                            return {...task,status:'inprogress'};
                        }else if(currentStatus === 'inprogress'){
                            return {...task,status:'done'};
                        }
                    }
                    return task;
                })
            })
            // console.log(get().tasks);
        },
        deleteTask : (taskId) => {
            console.log("task deleting");
            console.log(taskId);
            set({
                tasks : get().tasks.filter(task=>task.id !== taskId)
            })
        }
    }
)
,{
    name:'task-manager',
    getStorage: () => localStorage
}));

export default useStore;