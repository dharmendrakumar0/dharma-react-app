import React from 'react';

const Footer = () => {
    return (
        <footer>
            <div className="container py-5">
                <div className="row">
                    <div className="col-md-3">
                        <h3>Dharma Constructions</h3>
                        <div className="pe-5">
                            <p>Our post-construction services ensure that every project is completed to the highest standards,
                                    providing lasting value and satisfaction to our clients.</p>
                        </div>
                    </div>
                    <div className="col-md-3">
                        <h3>Our Services</h3>
                        <ul>
                            <li>
                                <a href="">Speciality Construction</a>
                            </li>
                            <li>
                                <a href="">Civil Construction</a>
                            </li>
                            <li>
                                <a href="">Residential Construction</a>
                            </li>
                            <li>
                                <a href="">Corporate Construction</a>
                            </li>
                            <li>
                                <a href="">Building Construction</a>
                            </li>
                            <li>
                                <a href="">Industrial Construction</a>
                            </li>
                        </ul>
                    </div>
                    <div className="col-md-3">
                        <h3>Quick Links</h3>
                        <ul>
                            <li>
                                <a href="">About Us</a>
                            </li>
                            <li>
                                <a href="">Services</a>
                            </li>
                            <li>
                                <a href="">Projects</a>
                            </li>
                            <li>
                                <a href="">Blog</a>
                            </li>
                            <li>
                                <a href="">Contact Us</a>
                            </li>
                        </ul>
                    </div>
                    <div className="col-md-3">
                        <h3>Contact Us</h3>
                        <ul>
                            <li>
                                <a href="">(888-000-000)</a>
                            </li>
                            <li>
                                <a href="">info@example.com</a>
                            </li>
                            <p>123 Main St, City, Country <br/>Noida, Utter Pradesh, 226017<br /> 087877xxxx</p>
                        </ul>
                    </div>
                </div>
                <hr />
                <div className="text-center pt-3">
                    Copyright @ 2026 Dharma Construtions. All Rights Reserved
                </div>
            </div>
        </footer>
    );
}

export default Footer;