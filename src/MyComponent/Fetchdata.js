import Newsitem from "./Newsitem"

import React, { Component } from 'react'

export default class Fetchdata extends Component {
    render() {
        const FetchData = async () => {

            let url = "https://newsapi.org/v2/top-headlines?country=us&apiKey=5fbfb2cdd4984a6cb09edf9a561ff75c"
            let data = await fetch(url);
            let parseData = data.json()
            console.log(parseData)

        }
        return (
            <div>

                <Newsitem />

                <button onClick={FetchData}>Get Data</button>


            </div>
        )
    }
}
