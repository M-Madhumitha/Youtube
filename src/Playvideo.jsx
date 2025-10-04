import axios from 'axios';
import React, { useEffect,useState } from 'react';
import Reactplayer from 'react-player'
import logo from './images/minitubelogo.png'
import ita2 from './images/playlist.png'
import ita3 from './images/shorts.png'
import ita4 from './images/subs.png'


export const Playvideo = () => {
    const [searchdata, setSearchdata] = useState('Trending');
  const [videos, setVideos] = useState([]);
  const BASE_URL = "https://youtube138.p.rapidapi.com";

  const options = {
    params: {
      hl: 'en',
      gl: 'US'
    },
    headers: {
      "X-RapidAPI-Key": import.meta.env.REACT_APP_YOUTUBE_API_KEY || '55ce2e1d94mshef4a6d2a96f84acp1b8978jsn97d307eabe4f',
      "X-RapidAPI-Host": "youtube138.p.rapidapi.com",
    },
  };

  // Function to fetch data
  const fetchData = async () => {
    try {
      const response = await axios.get(`${BASE_URL}/search/?q=${searchdata}`, options);
      console.log(response.data); // Correctly logs the data
      setVideos(response.data.contents || []);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };
  
  useEffect(()=>{
    fetchData()
  },[])

  // useEffect to fetch videos when searchdata changes
  // useEffect(() => {
  //   if (searchdata.trim() !== '') {
  //     fetchData();
  //   }
  // }, [searchdata]);

  // Function to format views count
  const formatViews = (views) => {
    if (views >= 1_000_000_000) {
      return (views / 1_000_000_000).toFixed(1).replace(/\.0$/, '') + 'B views';
    } else if (views >= 1_000_000) {
      return (views / 1_000_000).toFixed(1).replace(/\.0$/, '') + 'M views';
    } else if (views >= 1_000) {
      return (views / 1_000).toFixed(1).replace(/\.0$/, '') + 'K views';
    }
    return views + ' views';
  };

  // Handle form submission for search
  const handleSearchSubmit = (e) => {
    e.preventDefault(); // Prevent the default form submission
    fetchData(); // Fetch videos based on the search query
  };
 
  return (
    <div>
  {/* <!-- Navbar --> */}
  <div class="navbar">
    <div class="minisec">
      <img src={logo} alt="logo" class="logo" />
      <h2 class="mini">Minitube</h2>
    </div>

    
      <form onSubmit={handleSearchSubmit}>
          <div className="searchsec">
            <input 
              type="text" 
              className="search" 
              // value={searchdata}  
              placeholder="Search" 
              onChange={(event) => setSearchdata(event.target.value)} 
            />
            <button className="searchglass" aria-label="Search" type="submit">
              <i className="fa-solid fa-magnifying-glass"></i>
            </button>
          </div>
        </form>

    <div class="profile">M</div>
  </div>

  {/* <!-- Sidebar --> */}
  <aside class="sidebar" aria-label="Sidebar">
    <div class="items">
      <a href="#"><span class="itag"><i class="fa-solid fa-house"></i></span><h3 class="home1">Home</h3></a>
    </div>

    <div class="items">
      <a href="#"><span class="itag"><img src={ita3} alt="" class="shorts1" /></span><h3 class="home1">Shorts</h3></a>
    </div>

    <div class="items">
      <a href="#"><span class="itag"><img src={ita4} alt="" class="shorts1" /></span><h3 class="home1">Subscriptions</h3></a>
    </div>

    <div class="items">
      <a href="#"><span class="itag"><i class="fa-solid fa-clock-rotate-left"></i></span><h3 class="home1">History</h3></a>
    </div>

    <div class="items">
      <a href="#"><span class="itag"><img src={ita2} alt="" class="shorts1" /></span><h3 class="home1">Playlists</h3></a>
    </div>

    <div class="items">
      <a href="#"><span class="itag"><i class="fa-regular fa-clock"></i></span><h3 class="home1">Watch later</h3></a>
    </div>

    <div class="items">
      <a href="#"><span class="itag"><i class="fa-regular fa-thumbs-up"></i></span><h3 class="home1">Liked videos</h3></a>
    </div>

    <hr/>

    <div class="items">
      <a href="#"><span class="itag"><i class="fa-solid fa-bag-shopping"></i></span><h3 class="home1">Shopping</h3></a>
    </div>

    <div class="items">
      <a href="#"><span class="itag"><i class="fa-solid fa-music"></i></span><h3 class="home1">Music</h3></a>
    </div>

    <div class="items">
      <a href="#"><span class="itag"><i class="fa-solid fa-clapperboard"></i></span><h3 class="home1">Movies</h3></a>
    </div>

    <div class="items">
      <a href="#"><span class="itag"><i class="fa-solid fa-headset"></i></span><h3 class="home1">Live</h3></a>
    </div>

    <div class="items">
      <a href="#"><span class="itag"><i class="fa-solid fa-gamepad"></i></span><h3 class="home1">Gaming</h3></a>
    </div>

    <div class="items">
      <a href="#"><span class="itag"><i class="fa-regular fa-newspaper"></i></span><h3 class="home1">News</h3></a>
    </div>

    <div class="items">
      <a href="#"><span class="itag"><i class="fa-solid fa-trophy"></i></span><h3 class="home1">Sports</h3></a>
    </div>

    <div class="items">
      <a href="#"><span class="itag"><i class="fa-solid fa-graduation-cap"></i></span><h3 class="home1">Courses</h3></a>
    </div>

    <div class="items">
      <a href="#"><span class="itag"><i class="fa-solid fa-vest-patches"></i></span><h3 class="home1">Fashion & Beauty</h3></a>
    </div>

    <div class="items">
      <a href="#"><span class="itag"><i class="fa-solid fa-podcast"></i></span><h3 class="home1">Podcasts</h3></a>
    </div>


    <div class="items">
      <a href="#"><span class="itag"><i class="fa-solid fa-gear"></i></span><h3 class="home1">Settings</h3></a>
    </div>

    <div class="items">
      <a href="#"><span class="itag"><i class="fa-regular fa-flag"></i></span><h3 class="home1">Report History</h3></a>
    </div>

    <div class="items">
      <a href="#"><span class="itag"><i class="fa-regular fa-circle-question"></i></span><h3 class="home1">Help</h3></a>
    </div>

    <div class="items">
      <a href="#"><span class="itag"><i class="fa-solid fa-circle-info"></i></span><h3 class="home1">Send Feedback</h3></a>
    </div>

  </aside>

  {/* <!-- Main --> */}
  <div class="container">
    <main class="main">
      <div class="chips">
        <span>All</span><span>Music</span><span>Tamil Cinema</span>
        <span>Anirudh Ravichander</span><span>Chinmayi</span>
        <span>Shankar Mahadevan</span><span>Yuvan Shankar Raja</span>
        <span>Rhythms</span><span>T-Series</span>
      </div>

      <div class="videos">
        <div class="video1">
             {videos.map((video, index) => {
          const videoData = video.video;
          if (!videoData) return null;
          console.log(videoData);
          
          return (
            <div key={index}>
                <Reactplayer src={`https://www.youtube.com/watch?v=${videoData?.videoId}`} className='pic1'></Reactplayer>
              <h4>{videoData.title}</h4>
              <div className='small-logo'>
                <img src={videoData.author.avatar[0].url} alt="" className='small' />
              <div>
              <p className='tit'>{videoData.author.title}</p>
              <div className="auth">
              <p>{videoData.publishedTimeText}</p>
              <p>• {formatViews(videoData.stats.views)}</p>
              </div>
            </div>
            </div>
            </div>
          );
        })}
          
        </div>
        
      </div>
    </main>
  </div>
  </div>
    






  
  );
}
