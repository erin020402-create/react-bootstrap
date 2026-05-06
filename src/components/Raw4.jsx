import React from 'react'
import Container from 'react-bootstrap/Container'
import Row from 'react-bootstrap/Row'
import Col from 'react-bootstrap/Col'
import Image from 'react-bootstrap/Image'
import Button from 'react-bootstrap/Button'
import juice from '../assets/raw4.png'

function Raw4() {
    return (
        <div style={{ backgroundColor: 'rgba(159, 198, 224)' }}>
        <Container className='pt-5'>
            <Row>
                <Col className='order-2' lg={6} md={6} sm={12} >
                    <Image fluid src={juice} />      
                </Col>
                <Col className='order-1 ' lg={6} md={6} sm={12}>
                    <h1 className='title pt-5'>4 DAYS 4 WAYS</h1>
                    <p className='pt-2 pb-3'>Naturally sweet with a bright, tangy edge, making it both refreshing and energizing.
                        Packed with vitamin C and antioxidants, it supports immunity while aiding digestion
                         thanks to enzymes that help break down proteins. Its vibrant golden color and juicy
                          flavor make it a popular choice for smoothies, detox blends, and summer beverages,
                          offering a delicious way to stay hydrated and nourished.</p>
                    <Button className='py-2' style={{backgroundColor:'rgba(48, 29, 18)',border:'0px',borderRadius:'0px'}}>Start your Cleanse</Button>
                </Col>
            </Row>
        </Container>
        </div>
    )
}

export default Raw4