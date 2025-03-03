import React from 'react';

const postDetails = async (id) => {
    const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
    const data = await res.json();
    return data;
};

export default async function DetailsPage({ params }) {
    const { title, body } = await postDetails(params.id);

    return (
        <div>
            <h1 className='text-center font-bold text-4xl my-10'>Post Details Page</h1>
            <div className='bg-green-600 py-6 w-96 mx-auto px-10 rounded text-white'>
                <h1><strong>Title</strong>: {title}</h1>
                <h1><strong>Body</strong>: {body}</h1>
            </div>
        </div>
    );
}
