import React, { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Hero from '../sections/Hero'
import About from '../sections/About'
import Services from '../sections/Services'
import WhyChooseUs from '../sections/WhyChooseUs'
import Contact from '../sections/Contact'

const Home = () => {
    const { hash } = useLocation()

    useEffect(() => {
        if (hash) {
            const id = hash.replace('#', '')
            const el = document.getElementById(id)
            if (el) el.scrollIntoView({ behavior: 'smooth' })
        }
    }, [hash])

    return (
        <>
            <Hero />
            <About />
            <Services />
            <WhyChooseUs />
            <Contact />
        </>
    )
}

export default Home