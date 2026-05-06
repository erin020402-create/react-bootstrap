import React from 'react'
import Container from 'react-bootstrap/Container'
import Button from 'react-bootstrap/Button'
import Row from 'react-bootstrap/Row'
import Col from 'react-bootstrap/Col'
import bottle from '../assets/4bottles.png'
import mix from '../assets/mix.png'
import Image from 'react-bootstrap/Image'



function Header() {
    return (
        <div>
            <Container fluid style={{ backgroundColor: 'rgba(234, 234, 239)' }}>
                <Row className='justify-content-center text-center pt-5 pb-5' >
                    <Col md='auto'>
                        <h1 className='title fw-bolder' >DRINK. CLEANSE. LIVE</h1>
                        <div className='d-flex flex-md-row flex-column justify-content-evenly align-items-center flex-nowrap gap-3 py-3'>
                            <h3 className=''>4 STEP JUICE CLEANSE</h3>
                            <Button className='py-3' style={{ backgroundColor: 'rgba(48, 29, 18)', border: '0px' ,borderRadius:'0px'}}>Start your Cleanse</Button>
                        </div>

                    </Col>
                </Row>
                <Row className=' text-center pb-5'>
                    <Col md='auto' >   
                       <Image fluid src={bottle}/>
                       <Image fluid src={mix} style={{marginTop:'-190px'}}/>
                    </Col>
                </Row>
            </Container>
        </div>
    )
}

export default Header