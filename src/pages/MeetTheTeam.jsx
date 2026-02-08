import React from 'react';
import './MeetTheTeam.css';

const teamMembers = [
    {
        name: "Dr. Anupama Sharma",
        role: "Psychiatrist / Medical Director",
        bio: "Dr. Sharma is a board-certified psychiatrist with over 15 years of experience in treating a wide range of mental health conditions. She believes in a holistic approach that integrates medication management with psychotherapy and lifestyle changes.",
        image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
        name: "Sarah Johnson, LPA",
        role: "Licensed Psychological Associate",
        bio: "Sarah specializes in cognitive-behavioral therapy (CBT) and has extensive experience working with adolescents and adults dealing with anxiety and depression.",
        image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
        name: "Michael Chen, LCSW",
        role: "Licensed Clinical Social Worker",
        bio: "Michael provides a safe and supportive environment for clients to explore their feelings. He has a passion for helping individuals navigate life transitions and relationship issues.",
        image: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    }
];

const MeetTheTeam = () => {
    return (
        <div className="page-content">
            <section className="section page-header">
                <div className="container text-center">
                    <h1>Meet The Team</h1>
                    <p className="page-subtitle">COMPASSIONATE EXPERTS DEDICATED TO YOUR CARE</p>
                </div>
            </section>

            <section className="section team-section">
                <div className="container">
                    <div className="team-grid">
                        {teamMembers.map((member, index) => (
                            <div key={index} className="team-card">
                                <div className="member-image">
                                    <img src={member.image} alt={member.name} />
                                </div>
                                <div className="member-info">
                                    <h3>{member.name}</h3>
                                    <span className="member-role">{member.role}</span>
                                    <p className="member-bio">{member.bio}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default MeetTheTeam;
