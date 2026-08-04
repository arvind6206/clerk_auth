import {SignInButton, SignUpButton, UserButton, Show} from '@clerk/nextjs'

export default function Navbar(){
    return(
        <nav className='flex justify-between items-center p-5 border-b'>
            <h1 className='text-xl font-bold'>
                AuthApp
            </h1>
            <div className='flex gap-4 items-center'>
                <Show when="signed-out">
                    <SignInButton/>
                    <SignUpButton/>

                </Show>
                <Show when="signed-in">
                    <UserButton/>
                </Show>

            </div>
        </nav>
    )
}