import {auth} from '@clerk/nextjs/server'

export default async function Dashboard(){
    const {isAuthenticated, redirectToSignIn, userId} = await auth()

    if(!isAuthenticated){
        return redirectToSignIn()
    }

    return (
        <main className='p-10'>
            <h1 className='text-3xl font-bold'>
                Dashboard

            </h1>
            <p>
                User ID: {userId}
            </p>

        </main>
    )
}