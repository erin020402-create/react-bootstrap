import React from 'react'
import Container from 'react-bootstrap/Container'
import Button from 'react-bootstrap/Button'
import Image from 'react-bootstrap/Image'
import Col from 'react-bootstrap/Col'
import Row from 'react-bootstrap/Row'
import bottle from '../assets/raw1.png'

function Raw1() {
    return (
        <div style={{ backgroundColor: 'rgba(244, 203, 99)' }}>
            <Container className='pt-5'>
                <Row>
                    <Col lg={6} md={6} sm={12}>
                        <h1 className='title pt-5'>100% FRESH & NATURAL</h1>
                        <p className='pt-2 pb-3 py-sm-0'>Rich, deep-purple beverage is known for its naturally sweet yet slightly tart flavor and its 
                            impressive nutritional profile. Loaded with antioxidants like resveratrol and flavonoids, it 
                            supports heart health and helps combat oxidative stress in the body. It also provides essential
                             vitamins such as C and K, along with minerals that contribute to overall wellness. Often enjoyed 
                             on its own or blended into smoothies, its bold taste and smooth texture make it a refreshing and
                              nourishing choice for any time of day.</p>
                        <Button className='py-2' style={{ backgroundColor: 'rgba(48, 29, 18)', border: '0px' ,borderRadius:'0px'}}>Start your cleanse</Button>
                    </Col>
                    <Col lg={6} md={6} sm={12}>
                    <Image fluid src={bottle}/>    
                    </Col>
                </Row>

            </Container>
        </div>
    )
}

export default Raw1