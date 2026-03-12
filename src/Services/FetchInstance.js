

export const fetchInstance = async(endpoint,options= {}) =>{
    const defaultoptions = {
        method:options.method,
        headers:{
            'content-type': options.contentType ? options.contentType : ''
        
        },
        ...(options.body ?{
        body:JSON.stringify(options.body)}: {}),

    }
try {
    const response = await fetch(endpoint,defaultoptions)
    if(!response.ok){
        throw new Error(`Http error getting response: ${response.status}`)
    }
    const responsedata = await response.json();
    
    return {data:responsedata,status: response.status};
} 
catch (error) {
    throw new Error(`http Error getting response: ${error.status}`);
}
}