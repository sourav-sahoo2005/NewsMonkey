import React, { Component } from 'react'
import '../App.css';

export default class Newsitem extends Component {

    timeAgo(dateString) {
        let date = new Date(dateString);
        let currentDate = new Date();
        let diffTime = Math.abs(currentDate - date);
        let diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
        let diffHours = Math.floor((diffTime % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        let diffMinutes = Math.floor((diffTime % (1000 * 60 * 60)) / (1000 * 60));
        let diffSeconds = Math.floor((diffTime % (1000 * 60)) / 1000);

        if (diffDays > 0) {
            return `${diffDays} days ago`;
        } else if (diffHours > 0) {
            return `${diffHours} hours ago`;
        } else if (diffMinutes > 0) {
            return `${diffMinutes} minutes ago`;
        } else {
            return `${diffSeconds} seconds ago`;
        }
    }




    render() {
        let { title, description, urlToImage, url, name, date, author } = this.props


        return (



            < div  >
                <div className="card my-3 " key={url} >
                    <marquee scrollamount="3" className="translate-middle badge rounded-pill">
                        {name}
                    </marquee>
                    <img src={urlToImage} className="card-img-top" alt="..." />
                    <div className="card-body">
                        <h5 className="card-title">{title}</h5>
                        <p className="card-text">{description}</p>
                        <p className="card-text"><small className="text-body-secondary"><span>By {!author ? "Unknown" : author}</span> last updated  {this.timeAgo(date)}</small></p>
                        <a href={url} target="_blank" className="btn btn-sm cardbtn" >Read More</a>

                    </div>
                </div>
            </div >
        )
    }
}
