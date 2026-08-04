import Navbar from "@/components/Navbar";

export default function Home(){
  return(
    <>
      <Navbar/>
      <main className='flex flex-col items-center justify-center min-h-[80vh]'>
        <h1 className='text-5xl font-bold'>
            Next.js  Clerk Authentication
        </h1>
        <p className='mt-4 text-gray-500'>
          Learn authentication using Next.js and Clerk
        </p>

      </main>
    </>
  )
}