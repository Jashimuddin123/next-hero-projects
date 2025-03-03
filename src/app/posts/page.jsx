import Link from "next/link";

const getPostData = async () => {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/posts`);
    const data = await res.json();
    return data;
}

export default async function Page() {
    const getData = await getPostData();
    console.log('post data here', getData);

    return (
        <div>
            <h1 className="text-4xl font-bold text-center">Post page here</h1>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 p-10">
                {getData?.slice(0, 12)?.map(post => (
                    <div key={post.id} className="border bg-orange-400 border-black p-6 rounded"> 
                        <h1><strong>Title</strong>: {post.title}</h1>
                        <h2><strong>Description</strong>: {post.body}</h2>  
                        <Link href={`/posts/${post.id}`}>
                            <button className="bg-green-700 py-1 px-4 rounded mt-6">See More</button>
                        </Link>
                    </div>
                ))}
            </div>
        </div>
    );
}
