import React from 'react'
import Container from 'react-bootstrap/Container'
import Button from 'react-bootstrap/Button'
import Image from 'react-bootstrap/Image'
import Col from 'react-bootstrap/Col'
import Row from 'react-bootstrap/Row'
import juice from '../assets/raw2.png'
function Raw2() {
    return (
        <div style={{ backgroundColor: 'rgba(200, 219, 141)' }}>
            <Container className='pt-5'>
                <Row>
                    <Col className='order-2' lg={6} md={6} sm={12}>
                    <Image fluid src={juice}/>         
                    </Col>
                    <Col className='order-1' lg={6} md={6} sm={12}>
                        <h1 className='title pt-5'>DESIGNED BY NUTRITIONIST & CLEANSE SPECIALISTS.</h1>
                        <p className='pt-2 pb-3'>Refreshing, ruby-colored drink is loved for its light, naturally sweet flavor and high water content,
                             making it perfect for staying hydrated, especially in warm weather. Rich in antioxidants like lycopene
                              and packed with vitamins A and C, it supports skin health and overall wellness. Its crisp, cooling taste
                               makes it an ideal base for smoothies, mocktails, or simply enjoyed on its own as a revitalizing and 
                               thirst-quenching treat.</p>
                        <Button className='py-2' style={{ backgroundColor: 'rgba(48, 29, 18)', border: '0px' ,borderRadius:'0px'}}>Start your cleanse</Button>
                    </Col>
                </Row>
            </Container>
        </div>
    )
}

export default Raw2