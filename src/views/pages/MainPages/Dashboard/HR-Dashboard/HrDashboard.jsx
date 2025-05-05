import React from 'react';
import { Container, Row, Col, Card, ProgressBar, ListGroup } from 'react-bootstrap';
import { Pie, Bar, Line } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    ArcElement,
    BarElement,
    Tooltip,
    Legend,
} from 'chart.js';
import interviewImage from "../../../../../assets/img/dashboard/interview.svg"
import { BarChart, BarChart2, FileText, Image, Users } from 'react-feather';
import { LineChart } from 'recharts';
import { FiBarChart2, FiCheckSquare, FiClock, FiSlash, FiUmbrella, FiUserPlus, FiUsers } from 'react-icons/fi';
import { FaClock } from 'react-icons/fa';

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    ArcElement,
    BarElement,
    Tooltip,
    Legend
);

const HrDashboard = () => {
    const employeeInfoData = {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
        datasets: [
            {
                label: 'Employee Trend',
                data: [100, 120, 130, 110, 150, 140, 160],
                fill: false,
                borderColor: '#f06292',
                tension: 0.4,
            },
        ],
    };

    const topPerformers = [
        { name: "Luke Short", handle: "@Short", percent: 80, avatar: "/avatars/avatar1.png" },
        { name: "John Hard", handle: "@rdacre", percent: 70, avatar: "/avatars/avatar2.png" },
        { name: "Paul Rees", handle: "@Rees", percent: 77, avatar: "/avatars/avatar1.png" },
        { name: "Rachel Parr", handle: "@Parr", percent: 85, avatar: "/avatars/avatar3.png" },
        { name: "Eric Reid", handle: "@Eric", percent: 95, avatar: "/avatars/avatar4.png" },
    ];

    const interviews = [
        {
            name: "Natalie Gibson",
            role: "Ui/UX Designer",
            time: "1.30-1:30",
            avatar: "https://i.imgur.com/O1p3Z7O.png",
        },
        {
            name: "Peter Piperg",
            role: "Web Design",
            time: "9.00-1:30",
            avatar: "https://i.imgur.com/fzELGyz.png",
        },
        {
            name: "Robert Young",
            role: "PHP Developer",
            time: "1.30-2:30",
            avatar: "https://i.imgur.com/V0g7CyY.png",
        },
        {
            name: "Victoria Vbell",
            role: "IOS Developer",
            time: "2.00-3:30",
            avatar: "https://i.imgur.com/O1p3Z7O.png",
        },
        {
            name: "Mary Butler",
            role: "Writer",
            time: "4.00-4:30",
            avatar: "https://i.imgur.com/fzELGyz.png",
        },
        {
            name: "Youn Bel",
            role: "Unity 3d",
            time: "7.00-8.00",
            avatar: "https://i.imgur.com/fzELGyz.png",
        },
        {
            name: "Gibson Butler",
            role: "Networking",
            time: "8.00-9.00",
            avatar: "https://i.imgur.com/O1p3Z7O.png",
        },
        {
            name: "Youn Bel",
            role: "Unity 3d",
            time: "7.00-8.00",
            avatar: "https://i.imgur.com/fzELGyz.png",
        },
        {
            name: "Gibson Butler",
            role: "Networking",
            time: "8.00-9.00",
            avatar: "https://i.imgur.com/O1p3Z7O.png",
        },
        {
            name: "Gibson Butler",
            role: "Networking",
            time: "8.00-9.00",
            avatar: "https://i.imgur.com/O1p3Z7O.png",
        },
    ];

    const pieData = {
        labels: ['Men', 'Women'],
        datasets: [
            {
                data: [300, 123],
                backgroundColor: ['#42a5f5', '#f48fb1'],
            },
        ],
    };

    const barData = {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        datasets: [
            {
                label: 'UI/UX',
                data: [30, 20, 50, 40, 35, 45],
                backgroundColor: '#7e57c2',
            },
            {
                label: 'Web Dev',
                data: [20, 25, 35, 30, 45, 40],
                backgroundColor: '#42a5f5',
            },
            {
                label: 'QA',
                data: [10, 15, 20, 10, 20, 15],
                backgroundColor: '#ef5350',
            },
        ],
    };

    return (
        <div className='page-wrapper'>
            <Container fluid className="p-3">
                <Row>
                    <Col md={8}>
                        <Card className="mb-3">
                            <Card.Body>
                                <Line data={employeeInfoData} />
                            </Card.Body>
                        </Card>

                        <Row>
                            <Col md={7}>
                                <Card className="mb-3 shadow-sm">
                                    <Card.Body>
                                        <Card.Title style={{ fontWeight: 'bold' }}>Employees Availability</Card.Title>
                                        <Row className="pt-2">
                                            <Col xs={6} className="mb-4">
                                                <div className=" align-items-center border rounded p-3">
                                                    <FiCheckSquare size={32} className="me-3 " style={{ fontWeight: '900' }} />
                                                    <div>
                                                        <div style={{ fontWeight: '600' }}>Attendance</div>
                                                        <div>400</div>
                                                    </div>
                                                </div>
                                            </Col>
                                            <Col xs={6} className="mb-4">
                                                <div className=" align-items-center border rounded p-3">
                                                    <FiClock size={32} className="me-3 " style={{ fontWeight: '900' }} />
                                                    <div>
                                                        <div style={{ fontWeight: '600' }}>Late Coming</div>
                                                        <div>17</div>
                                                    </div>
                                                </div>
                                            </Col>
                                            <Col xs={6} className="mb-4">
                                                <div className=" align-items-center border rounded p-3">
                                                    <FiSlash size={32} className="me-3 " style={{ fontWeight: '900' }} />
                                                    <div>
                                                        <div style={{ fontWeight: '600' }}>Absent</div>
                                                        <div>06</div>
                                                    </div>
                                                </div>
                                            </Col>
                                            <Col xs={6} className="mb-4">
                                                <div className="align-items-center border rounded p-3">
                                                    <FiUmbrella size={32} className="me-3 " style={{ fontWeight: '900' }} />
                                                    <div>
                                                        <div style={{ fontWeight: '600' }}>Leave Apply</div>
                                                        <div>14</div>
                                                    </div>
                                                </div>
                                            </Col>
                                        </Row>
                                    </Card.Body>
                                </Card>
                            </Col>
                            <Col md={5}>
                                <Card className="mb-3" >
                                    <Card.Body>
                                        <div className='d-flex justify-content-between'>
                                            <Card.Title className='fw-bold'>Total Employees</Card.Title>
                                            <h3 className="text-center fw-bold fs-5">423</h3>
                                        </div>
                                        <Pie data={pieData} />
                                    </Card.Body>
                                </Card>
                            </Col>
                        </Row>

                        <Card className="mb-3">
                            <Card.Body >
                                <Card.Title>Top Hiring Sources</Card.Title>
                                <Bar data={barData} height={200} width={800} />
                            </Card.Body>
                        </Card>
                    </Col>

                    <Col md={4}>
                        <div
                            style={{
                                backgroundColor: "#5b2c9d",
                                borderRadius: "10px",
                                overflow: "hidden",
                                color: "white",
                                height: "180px",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                                padding: "0 20px",
                                marginBottom: "15px",
                            }}
                        >
                            <div >
                                {/* Circular Icon */}
                                <div
                                    style={{
                                        backgroundColor: "#ffffff",
                                        borderRadius: "50%",
                                        padding: "10px",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        marginRight: "15px",
                                        marginBottom: "25px",
                                        width: "50px",
                                        height: "50px",
                                    }}
                                >
                                    <FileText size={25} color="#5b2c9d" />
                                </div>
                                {/* Text */}
                                <div>
                                    <h2 style={{ fontWeight: "bold", fontSize: "2rem", color: "white" }}>
                                        1546
                                    </h2>
                                    <p style={{ fontSize: "1rem" }}>Applications</p>
                                </div>
                            </div>
                            {/* Image */}
                            <div>
                                <img
                                    src={interviewImage}
                                    alt="applications"
                                    style={{ height: "90px" }}
                                />
                            </div>
                        </div>

                        <div
                            style={{
                                borderRadius: "10px",
                                overflow: "hidden",
                                color: "white",
                                height: "110px",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                                padding: "0 20px",
                                marginBottom: "15px",
                                backgroundColor: "white",
                                border: "1px solid #ccc",
                                boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
                            }}
                        >
                            <div className='d-flex' >
                                {/* Circular Icon */}
                                <div
                                    style={{
                                        backgroundColor: "lightgreen",
                                        borderRadius: "50%",
                                        padding: "10px",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        marginRight: "15px",
                                        marginBottom: "25px",
                                        width: "50px",
                                        height: "50px",
                                    }}
                                >
                                    <Users size={25} color="black" />
                                </div>
                                {/* Text */}
                                <div>
                                    <h2 style={{ fontWeight: "bold", fontSize: "2rem" }}>
                                        246
                                    </h2>
                                    <p style={{ fontSize: "1rem", color: "black" }}>Interviews</p>
                                </div>
                            </div>
                            {/* Image */}
                            <div>
                                <FiBarChart2 size={25} color='lightgreen' />
                            </div>
                        </div>

                        <div
                            style={{
                                borderRadius: "10px",
                                overflow: "hidden",
                                color: "white",
                                height: "110px",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                                padding: "0 20px",
                                marginBottom: "15px",
                                backgroundColor: "white",
                                border: "1px solid #ccc",
                                boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
                            }}
                        >
                            <div className='d-flex' >
                                {/* Circular Icon */}
                                <div
                                    style={{
                                        backgroundColor: "lightgreen",
                                        borderRadius: "50%",
                                        padding: "10px",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        marginRight: "15px",
                                        marginBottom: "25px",
                                        width: "50px",
                                        height: "50px",
                                    }}
                                >
                                    <FiUserPlus size={25} color="black" />
                                </div>
                                {/* Text */}
                                <div>
                                    <h2 style={{ fontWeight: "bold", fontSize: "2rem" }}>
                                        101
                                    </h2>
                                    <p style={{ fontSize: "1rem", color: "black" }}>Hired</p>
                                </div>
                            </div>
                            {/* Image */}
                            <div>
                                <FiBarChart2 size={25} color='lightgreen' />
                            </div>
                        </div>

                        <Card className="mb-3">
                            <Card.Body>
                                <Card.Title className="fw-bold">Upcomming Interviews</Card.Title>
                                <ListGroup variant="flush">
                                    {interviews.map((person, idx) => (
                                        <ListGroup.Item key={idx}>
                                            <Row className="align-items-center">
                                                <Col xs={2}>
                                                    <Image src={person.avatar} roundedCircle width={40} />
                                                </Col>
                                                <Col xs={7}>
                                                    <div className="fw-bold">{person.name}</div>
                                                    <div className="text-muted small">{person.role}</div>
                                                </Col>
                                                <Col xs={3} className="text-end text-muted small  d-flex align-items-center justify-content-end">
                                                    {person.time}
                                                </Col>

                                            </Row>
                                        </ListGroup.Item>
                                    ))}
                                </ListGroup>
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>

                <Card className="mt-4" style={{ backgroundColor: '#f5c8e0' }}>
                    <Card.Body>
                        <Card.Title className="fw-bold">Top Performers</Card.Title>
                        <Row className="align-items-center">
                            {/* Left Summary Section */}
                            <Col md={3}>
                                <p className='text-nowrap'>
                                    You have <strong>140 influencers</strong> in your company.
                                </p>
                                <div className='d-flex gap-5'>
                                    <div>
                                        <h3 className="fw-bold">350</h3>
                                        <p className="text-muted">New Task</p>
                                    </div>
                                    <div>
                                        <h3 className="fw-bold">130</h3>
                                        <p className="text-muted">Task Completed</p>
                                    </div>
                                </div>
                            </Col>

                            {/* Performer Cards */}
                            <Col md={9}>
                                <Row>
                                    {topPerformers.map((person, idx) => (
                                        <Col key={idx} className="mb-3 d-flex justify-content-center">
                                            <div
                                                className="bg-white p-3 rounded shadow-sm text-center"
                                                style={{ width: "140px" }}
                                            >
                                                <Image
                                                    src={person.avatar}
                                                    roundedCircle
                                                    width="50"
                                                    height="50"
                                                    className="mb-2"
                                                />
                                                <h6 className="fw-bold mb-0">{person.name}</h6>
                                                <p className="text-muted small">{person.handle}</p>
                                                <h5 className="fw-bold text-primary">{person.percent}%</h5>
                                            </div>
                                        </Col>
                                    ))}
                                </Row>
                            </Col>
                        </Row>
                    </Card.Body>
                </Card>
            </Container>
        </div>
    );
};

export default HrDashboard;
