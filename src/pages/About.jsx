function About() {
  return (
    <div className="p-8">
      <h2 className="text-3xl font-bold mb-6">About Me</h2>

      <div className="grid grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-xl font-bold">Sports</h3>
          <p className="text-gray-600 mt-2">
            I love playing and watching sports, especially football.
          </p>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-xl font-bold">Video Games</h3>
          <p className="text-gray-600 mt-2">
            In my free time, I enjoy playing video games and competing with friends.
          </p>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-xl font-bold">Walking My Dog</h3>
          <p className="text-gray-600 mt-2">
            I enjoy getting outside and taking my dog for walks around the neighborhood.
          </p>
        </div>
      </div>

      <div className="flex justify-center gap-6 mt-10 flex-wrap">
        <img
          src="images/skyblue.jpeg"
          className="w-96 h-64 object-cover rounded-lg"
        />

        <img
          src="images/dream.jpg"
          className="w-96 h-64 object-cover rounded-lg"
        />

        <img
          src="images/ncaa.jpg"
          className="w-96 h-64 object-cover rounded-lg"
        />
      </div>
    </div>
  )
}

export default About