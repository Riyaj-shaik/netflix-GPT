const VideoTitle = (props) => {
  const { title, overview } = props;
  return (
    <div className="w-screen h-full aspect-video pt-[24%] px-10 absolute text-white bg-gradient-to-r from-black z-50">
      <h1 className="text-4xl font-bold">{title}</h1>
      <p className="py-4 text-sm w-1/4 ">{overview}</p>
      <div>
        <button className="bg-white text-black p-3 px-10 rounded-md font-bold mx-2 hover:bg-white/80">
          ▷ Play
        </button>
        <button className="bg-gray-500/50 text-white p-3 px-10 rounded-md font-bold">
          More Info
        </button>
      </div>
    </div>
  );
};
export default VideoTitle;
