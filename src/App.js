import logo from './logo.svg';
import './App.css';
import { useState } from 'react';
import {useCreatePostsMutation,useGetPostsQuery} from "./service/jsonPlaceHolderApi"//these are the hooks which have been created by default


function App() {
  const [newPost,setNewPost] = useState({title: "", body: "", id:999});
  const {data,error,isLoading}= useGetPostsQuery();
  const [createPosts, {isLoading: isCreating, error: createError}]= useCreatePostsMutation();//it is going to return a function first an dit is going to be called when we execute the mutation
  if(isLoading)
    return(<h1>Loading....</h1>)
  if(createError)
    return <h1>There was an error creating the post</h1>
  if(error)
     return(<h1>There was an error</h1>)

  const handleCreatePost = async () =>{
    await createPosts(newPost);
  }
  console.log(data);
  return (
    <div className="App">
      <h1>My Data</h1>

      <div>
        <input type="text" placeholder="Title..." onChange={(e)=> setNewPost((prev)=>({...prev,title:e.target.value}))}></input>
        <input type="text" placeholder="Body...." onChange={(e)=> setNewPost((prev)=>({...prev,body:e.target.value}))}></input>
        <button onClick={handleCreatePost} disabled={isCreating}>Create Post</button>
      </div>
        <div>
          {data?.map((a)=>(
            <p>{a.title}</p>
          ))}
        </div>
    </div>
  );
}

export default App;
