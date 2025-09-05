
import React from 'react';
import TopSpot from './TopSpot'; // Import the child component

const images = [
    { index: 1, label: "View on Map 1", backgroundImage: "https://www.californiabeaches.com/wp-content/uploads/2016/05/SDZOoSafariPark-1000x556.jpg" },
    { index: 2, label: "View on Map 2", backgroundImage: "https://th.bing.com/th/id/OIP.0Ogz_2gOP44DwWp-AOvMPQHaEK?w=291&h=181&c=7&r=0&o=7&dpr=2&pid=1.7&rm=3" },
    { index: 3, label: "View on Map 3", backgroundImage: "https://assets.metrolinx.com/image/upload/s--hjCQGs0v--/c_limit,f_auto,q_auto,w_3840/v1/Images/GO/TCC_Spider_people_cosplayers" },
    { index: 4, label: "View on Map 4", backgroundImage: "https://th.bing.com/th/id/R.b5660cae0ac982714b80057cc93fbc66?rik=qlGJieJg0Rh51g&riu=http%3a%2f%2fmrandmrsromance.com%2fwp-content%2fuploads%2f2015%2f01%2fMr-and-Mrs-Romance-Things-to-do-in-San-Diego-Stone-Brewery-10.jpg&ehk=aMgQp1aeSRyQKKfwO1RizH5uz2fG8G7XOzoH8DU8rPw%3d&risl=&pid=ImgRaw&r=0"},
    { index: 5, label: "View on Map 5", backgroundImage: "https://restaurants.yelp.com/wp-content/uploads/2022/03/Cafe-21-Gaslamp-Sangrias-848x477.jpg"},
    { index: 6, label: "View on Map 6", backgroundImage: "https://www.pbsurfshop.com/wp-content/uploads/2021/07/pb-surf-shop-2-draft-4-768x512.jpg"},
    { index: 7, label: "View on Map 7", backgroundImage: "https://th.bing.com/th/id/R.4870463b904f40f87ea21da4f4b6217c?rik=5Gcase4P9jrZLg&riu=http%3a%2f%2fwww.torreypinesgolfcourse.com%2fassets%2fimages%2ftorrey-pines-north-10-aerial-sunset-72ppi-2000x1522.jpeg&ehk=WqQHILqRIuhGVM6Jo8sQa1YR9cWzPThqIuGl%2f%2f%2fYPUc%3d&risl=&pid=ImgRaw&r=0"},
    { index: 8, label: "View on Map 8", backgroundImage: "https://image.rush49.com/rush49/images/ghost-tour-web1659648235.jpg"},
    { index: 9, label: "View on Map 9", backgroundImage: "https://thvnext.bing.com/th/id/OIP.nVlBVVGcZoQKjqBEF171ygHaEL?w=280&h=180&c=7&r=0&o=7&cb=ucfimgc2&dpr=2&pid=1.7&rm=3"},
    { index: 10, label: "View on Map 10",backgroundImage: "https://www.sandiegan.com/images/lead.museumofman.jpg"},
    { index: 11, label: "View on Map 11",backgroundImage: "https://skydancingblog.com/wp-content/uploads/2018/11/adams-avenue-book-store-in-san-diego-ca-bartleby.jpg"},
    { index: 12, label: "View on Map 12",backgroundImage: "https://secretsandiego.com/wp-content/uploads/2023/07/crazee-burge.jpg"},
    { index: 13, label: "View on Map 13",backgroundImage: "https://images.squarespace-cdn.com/content/v1/60296db838abaf5355031dcc/1619587028481-7BI0WHS13GIOUTYIN38F/Ajisen+Ramen+San+Diego.jpeg?format=2500w"},
    { index: 14, label: "View on Map 14",backgroundImage: "https://www.ultimatehotspringsguide.com/uploads/1/0/5/4/105466343/published/agua-sign_1.jpg?1525121864"},
    { index: 15, label: "View on Map 15",backgroundImage: "phttps://media.sandiegoreader.com/img/photos/2015/10/27/ThriftTrader_2_t670.JPG?b3f6a5d7692ccc373d56e40cf708e3fa67d9af9d"},
    { index: 16, label: "View on Map 16",backgroundImage: "https://a.mktgcdn.com/p/sgbdg-_lDpqQay4EgpmJLMiD3nJGg6FAGgL085yEKM4/1200x800.jpg"},
    { index: 17, label: "View on Map 17",backgroundImage: "https://i.ytimg.com/vi/P8heS0Ft_f4/maxresdefault.jpg"},
    { index: 18, label: "View on Map 18",backgroundImage: "https://templeadventures.com/wp-content/uploads/2022/08/David-looking-amazing-on-the-P2-sidemount-01.jpeg"},
    { index: 19, label: "View on Map 19",backgroundImage: "https://blog.sandiego.org/wp-content/uploads/2013/11/casbah.jpg"},
    { index: 20, label: "View on Map 20",backgroundImage: "https://www.legoland.com/california/media/a5ifxq1c/entrance.jpeg"},
    { index: 21, label: "View on Map 21",backgroundImage: "https://c8.alamy.com/comp/DW55CB/san-diego-central-library-domed-building-san-diego-california-united-DW55CB.jpg"},
    { index: 22, label: "View on Map 22",backgroundImage: "https://media.sandiegoreader.com/img/photos/2013/12/02/Grinch13_16_web_1_t670.jpg?b3f6a5d7692ccc373d56e40cf708e3fa67d9af9d"},
    { index: 23, label: "View on Map 23",backgroundImage: "https://theresandiego.com/wp-content/uploads/prado2.jpg"},
    { index: 24, label: "View on Map 24",backgroundImage: "https://surfstylevacationhomes.com/wp-content/uploads/2017/09/Rays.jpg"},
    { index: 25, label: "View on Map 25",backgroundImage: "https://1.bp.blogspot.com/-SAxsss2eKIw/Xn0SuilM2MI/AAAAAAAApWg/IylnYiDuiSghztxqVhtisuHobRhHjAVqwCLcBGAsYHQ/s1600/Screen%2BShot%2B2020-03-26%2Bat%2B1.37.37%2BPM.png"},
    { index: 26, label: "View on Map 26",backgroundImage: "https://i.pinimg.com/736x/c9/fe/4a/c9fe4a198e0e6ff92b6b5122f3e95fba--free-fun-in-november.jpg"},
    { index: 27, label: "View on Map 27",backgroundImage: "https://www.flytorrey.com/wp-content/uploads/2020/10/MG_0053-scaled.jpg"},
    { index: 28, label: "View on Map 28",backgroundImage: "https://i0.wp.com/www.tripwellness.com/wp-content/uploads/2015/08/20150829_075313.jpg"},
    { index: 29, label: "View on Map 29",backgroundImage: "https://i.pinimg.com/originals/0c/64/5c/0c645c4e1d2be821b0b27053eebd108f.jpg"},
    { index: 30, label: "View on Map 30",backgroundImage: "https://www.hashhouseagogo.com/app/uploads/2018/04/hash-house-48-of-191-1024x683.jpg"}
  ];

const TopSpots = ({ spots }) => {
    return (
        <div data-testid="topspots">
            {spots.map((spot, index) => (
                <TopSpot
                    key={spot.id} // Add a unique key from your data
                    name={spot.name}
                    description={spot.description}
                    location={spot.location}
                    image={images[index]?.backgroundImage}  //pass image based on index
                  />
            ))}
        </div>
    );
};
export default TopSpots;