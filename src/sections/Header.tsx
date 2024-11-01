export const Header = () => {
  return <div className="flex justify-center items-center fixed top-3 w-full z-10" >
    <nav className="flex gap-1 p-0.5 border border-white/15 rounded-full bg-white/10 backdrop-blur">
      <a href="#" className="nav-item">Home</a>
      {/* <a href="#" className="nav-item">Blogs</a> */}
      <a href="#join-waitlist-section" className="nav-item bg-secondary text-white/90 hover:bg-secondary/75 ">Join Wait List</a>
      <a href="/blog" className="nav-item">Blogs</a>
    </nav>
  </div>;
};
