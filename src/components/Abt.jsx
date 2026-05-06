import React from 'react'
import Container from 'react-bootstrap/Container'

function Abt() {
    return (
        <div>
            <Container fluid className='py-5 d-flex flex-md-row flex-column align-items-center justify-content-evenly'>
                <div className='d-flex justify-content-center align-items-center text-center my-3' style={{backgroundColor:'rgba(184, 127, 166)',width:'200px',height:'70px'}}>
                    <p className='pt-3 fw-semibold'>RAW & ORGANIC</p>
                </div>
                <div  className='d-flex justify-content-center align-items-center text-center my-3' style={{ backgroundColor: 'rgba(159, 198, 224)',width:'200px',height:'70px' }}>
                    <p className='pt-3 fw-semibold'>PREMIUM QUALITY</p>
                </div>
                <div className='d-flex justify-content-center align-items-center text-center my-3' style={{ backgroundColor: 'rgba(200, 219, 141)',width:'200px',height:'70px'}}>
                    <p className='pt-3 fw-semibold'>DELIVERED RIGHT TO YOUR DOOR</p>
                </div>
            </Container>
        </div>
    )
}

export default Abt