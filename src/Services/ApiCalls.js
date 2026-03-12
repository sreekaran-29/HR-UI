import { Api, endPoints } from "../Constant/Apis"
const baseUrl="http://127.0.0.1:8000/api/"
const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJmN2IzYThlMS00MmM5LTRkMTUtOWEwYi1jODFkNjJlM2Y0YTkiLCJyb2xlIjoiU3VwZXJBZG1pbiIsInVzZXJuYW1lIjoiU3JlZSBLYXJhbiIsImFjY291bnRJZCI6IjEyMzQ1Njc4OTAiLCJ1c2VyX2VtYWlsIjoic3JlZUBtYWlsaW5hdG9yLmNvbSIsInVzZXJfaWQiOiJmN2IzYThlMS00MmM5LTRkMTUtOWEwYi1jODFkNjJlM2Y0YTkiLCJpYXQiOjE3NjUxNjc5NDQsImV4cCI6MTc2NTE3MTU0NH0.Tzmyucs7Dteq5iuAcztzGDN3W9VFvb6EOwE74pJM-do"

export const generate = async (datatosend, baseURI) => {
    try {
        const res = await fetch(baseURI + endPoints.generate, {
            method: 'post',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(datatosend), 
        });
        const response = await res.json();
        return response;
    } catch (error) {
        console.error('Error in generate:', error);
        throw error;
    }
};

export const documentupload = async(datatosend,baseURI) => {
    const upload =  await fetch(baseURI+endPoints.upload,
        {
            method: 'post',
            body:datatosend,
        }
    ).then((res) => {const response =res.json();
        return response;
    })
    return upload;
}

export const getallusers = async () => {
    try {
        const res = await fetch(baseUrl + endPoints.getallusers, {
            method: 'get',
        });
        const response = await res.json(); 
        return response; 
    } catch (error) {
        console.error('Error in getallusers:', error);
        throw error; 
    }
};

export const getallsubsctriptions = async () => {
    try {
        const res = await fetch(baseUrl + endPoints.getallsubscriptions, {
            method: 'get',
            headers: { 
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
             },
        });
        const response = await res.json(); 
        return response; 
    } catch (error) {
        console.error('Error in getallsubscriptions:', error);
        throw error; 
    }
}

export const SaveSubscription = async (datatosend) => {
    try {
        const res = await fetch(baseUrl + endPoints.createSubscription, {
            method: 'post',
            headers: { 
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify(datatosend),
        });
        const response = await res.json();
        return response;
    } catch (error) {
        console.error('Error in SaveSubscription:', error);
        throw error;
    }
}

export const deletesubscriptionbyID = async (id) => {
    try {
        const res = await fetch(`${baseUrl + endPoints.deleteSubscription}/${id}`, {
            method: 'delete',
            headers: { 
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
        });
        const response = await res.json();
        return response;
    } catch (error) {
        console.error('Error in deletesubscriptionbyID:', error);
        throw error;
    }
}