export default function Services() {
  return (
    <main style={{ paddingTop: '120px' }}>
        <section className="container animate-on-scroll" style={{ marginBottom: 'var(--space-xl)' }}>
            <h1 style={{ maxWidth: '800px' }}>Structural workflows designed to transform conceptual visions into enduring realities.</h1>
        </section>

        <section className="container">
            {[
                { title: 'Architectural\nDesign', desc: 'We provide comprehensive design services ranging from initial schematic modeling to final construction documentation.', list: ['Site Analysis & Feasibility', '3D Conceptual Modeling', 'Permit Acquisition'] },
                { title: 'Interior\nArchitecture', desc: 'We balance aesthetics and usability through meticulous material selection and intelligent spatial planning.', list: ['Space Planning', 'Material & Finish Specification', 'Custom Millwork Design'] },
                { title: 'Construction\nAdministration', desc: 'We act as the client\'s advocate during the construction phase, ensuring contractors adhere strictly to drawings.', list: ['Contractor Bidding & Negotiation', 'On-site Quality Control', 'Budget Lifecycle Management'] }
            ].map((service, idx) => (
                <div key={idx} className="service-block grid-2 animate-on-scroll">
                    <div>
                        <h2 style={{ fontSize: '2.5rem', whiteSpace: 'pre-line' }}>{service.title}</h2>
                    </div>
                    <div>
                        <p>{service.desc}</p>
                        <ul className="service-list">
                            {service.list.map(item => (
                                <li key={item}><strong>{item}</strong></li>
                            ))}
                        </ul>
                    </div>
                </div>
            ))}
        </section>
    </main>
  );
}