export default function Contact() {
    return (
        <div className='Contact'>
            <button className="contact-btn">Contact</button>
            <div className="contact-container">

                <div className="contact-info">
                    <p>📞 +994 707771277</p>
                    <p>✉️ support@ezizluxury.az</p>
                    <p>📍 Baku, Azerbaijan</p>
                    <p>Working hours: 09:00 — 21:00</p>
                 </div>

                <form className="contact-form">
                    <input type="text" placeholder="Your Name" required />
                    <input type="email" placeholder="Your Email" required />
                    <textarea placeholder="Your Message" required></textarea>
                    <button className="main-btn" type="submit">Send Message</button>
                </form>

               
            </div>
        </div>
    );
}