import React from 'react'
import Container from 'react-bootstrap/Container'
import Col from 'react-bootstrap/Col'
import Row from 'react-bootstrap/Row'
import Button from 'react-bootstrap/Button'
import Image from 'react-bootstrap/Image'
import juice from '../assets/raw3.png'

function Raw3() {
    return (
        <div style={{backgroundColor:'rgba(184, 127, 166)'}}>
            <Container className='pt-5' >
                <Row>
                    <Col lg={6} md={6} sm={12}>
                        <h1 className='title pt-5'>AWARD WINNING TASTE</h1>
                        <p className='pt-2 pb-3'>Vibrant green beverage offers a refreshing balance of sweet and tangy flavors, making it a standout choice for a revitalizing drink. Rich in vitamin C, fiber, and antioxidants, it supports immune health, aids digestion, and promotes glowing skin. Its naturally bright color and zesty taste pair well with other fruits in smoothies or can be enjoyed on its own for a crisp, energizing boost. Light yet nutrient-dense, it’s a delicious way to stay refreshed and nourished throughout the day.</p>
                        <Button className='py-2' style={{backgroundColor:'rgba(48, 29, 18)',border:'0px',borderRadius:'0px'}}>Start your Cleanse</Button>
                    </Col>
                    <Col lg={6} md={6} sm={12}>
                        <Image fluid src={juice}/>
                    </Col>
                </Row>
            </Container>
            </div>
        
    )
}

export default Raw3