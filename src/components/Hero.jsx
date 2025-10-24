const Hero = () => (
  <section className="flex flex-col items-center text-center py-20 bg-gradient-to-b from-blue-100 to-white">
    <h2 className="text-4xl font-bold mb-4">Hi, I'm Jane Doe 👋</h2>
    <p className="max-w-lg text-gray-600 mb-6">
      I'm a React Developer passionate about building beautiful, performant web applications.
    </p>
    <a
      href="#projects"
      className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600"
    >
      View My Work
    </a>
  </section>
);

export default Hero;
