import app,{startApp} from "./app";

startApp().then(()=>{
    app.listen(4005,()=>console.log('Server running on port 4005'))
})