import MainLayout from '../layouts/MainLayout'
import PageTitle from '../components/PageTitle'

function About() {
  return (
    <MainLayout>

      <section className="mt-8">
        <h1 className="text-3xl font-bold text-lg">
          About Us
        </h1>
      </section>
       <img src="/images/about.jpeg"alt="home" className='rounded-lg mt-8' />
     
       <section className="mt-8">
        <h5 className="text-3xl font-bold text-center text-rond">
          Morning Bake 
        </h5>
      </section>

      <section className="mt-8">
        <h5 className="text-3xl  text-center text-rond">
          Location: Nakhon Pathom, Thailand
        </h5>
      </section>

      <section className="mt-8">
        <h5 className="text-3xl  text-center text-rond">
          Opening Hours: 07:00 - 17:00
        </h5>
      </section>

<section className="mt-8">
        <h5 className="text-3xl  text-center text-rond">
          Tel: 034-362-666
        </h5>
      </section>



    </MainLayout>
  )
}

export default About