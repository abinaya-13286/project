const Contact = () => (
  <section id="contact" className="py-16 bg-gray-100 text-center">
    <h3 className="text-3xl font-semibold mb-8">Contact Me</h3>
    <form className="max-w-md mx-auto flex flex-col gap-4">
      <input type="text" placeholder="Your Name" className="border p-2 rounded" />
      <input type="email" placeholder="Your Email" className="border p-2 rounded" />
      <textarea placeholder="Your Message" className="border p-2 rounded h-24"></textarea>
      <button className="bg-blue-500 text-white py-2 rounded hover:bg-blue-600">
        Send Message
      </button>
    </form>
  </section>
);

export default Contact;
