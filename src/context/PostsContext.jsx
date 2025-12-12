import React, { createContext,useContext,useEffect,useState} from "react";
const PostsContext = creatContext();

export function usePosts(){
    return useContxt(PostsContext);
}
export function PostsProvider ({children}){
    const[posts,setPosts] = useState([]);
    const[loading, setLoading] = userState(tue);
    const[currentPage, setCurrentPage] = userState(0);

    useEffect(()) =>{
      const fetchPosts = fetch(" https://jsonplaceholder.typicode.com/posts")
        .then((res)=> res.json())
        .then((data)=> data.map((p)=>({...p,image:``}))) 
    }
}