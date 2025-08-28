import React, { Component } from 'react'
import Newsitem from './Newsitem'
import Loding from './Loding';
import PropTypes from 'prop-types'
import InfiniteScroll from "react-infinite-scroll-component";



export default class News extends Component {

    static defaultProps = {
        category: "general",
        language: "en"
    }
    static propTypes = {
        category: PropTypes.string,
        language: PropTypes.string,
    }

    constructor() {
        super();
        this.state = {
            article: [],
            defaultImgUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSCEMbFWnCg1Z7GxYgkvk60mlDCP_5Pni53Kg&s",
            loading: false,
            page: 1,
            pagesize: 8,
            totalResults: 0
        }
    }
    // async newsUpdate(){
    //     console.log(this.state.page)
    //     let url = `https://newsapi.org/v2/top-headlines?country=us&language=${this.props.language}&category=${this.props.category}&apiKey=${this.props.apikey}&page=${this.state.page}&pageSize=${this.state.pagesize}`
    //     let data = await fetch(url);
    //     this.setState({
    //         loading : true
    //     })
    //     let parseData = await data.json()
    //     this.setState({
    //         loading : true
    //     })
    //     this.setState({
    //         article: parseData.articles,
    //         totalResults: parseData.totalResults

    //     })
    //     this.setState({
    //         loading : false
    //     })


    // }

    async componentDidMount() {

        let url = `https://newsapi.org/v2/top-headlines?country=us&category=${this.props.category}&apiKey=${this.props.apikey}&page=${this.state.page}&pageSize=${this.state.pagesize}`

        let data = await fetch(url);
        this.setState({
            loading: true
        })
        let parseData = await data.json()
        this.setState({
            loading: true
        })
        this.setState({
            article: parseData.articles,
            totalResults: parseData.totalResults,
            loading: false

        })

        document.title = this.props.category+" | NewsMonkey"


    }


    // tooglePrev = async () => {
    //     let url = `https://newsapi.org/v2/top-headlines?country=us&category=${this.props.category}&apiKey=${this.props.apikey}&page=${this.state.page - 1}&pageSize=${this.state.pagesize}`
    //     let data = await fetch(url);
    //     this.setState({
    //         loading: true
    //     })
    //     let parseData = await data.json()
    //     this.setState({
    //         loading: true
    //     })
    //     this.setState({
    //         article: parseData.articles,
    //         page: this.state.page - 1
    //     })
    //     this.setState({
    //         loading: false
    //     })

    //     // this.setState({
    //     //         page: this.state.page - 1
    //     //     })
    //     //     this.newsUpdate()


    // }
    // toogleNext = async () => {

    //     let url = `https://newsapi.org/v2/top-headlines?country=us&category=${this.props.category}&apiKey=${this.props.apikey}&page=${this.state.page + 1}&pageSize=${this.state.pagesize}`
    //     let data = await fetch(url);
    //     this.setState({
    //         loading: true
    //     })
    //     let parseData = await data.json()
    //     this.setState({
    //         loading: false
    //     })
    //     this.setState({
    //         article: parseData.articles,
    //         page: this.state.page + 1
    //     })

    //     // this.setState({
    //     //     page: this.state.page + 1

    //     // })
    //     // // console.log(this.state.page)
    //     // this.newsUpdate()


    // }

    fetchMoreData = async () => {

        let url = `https://newsapi.org/v2/top-headlines?country=us&category=${this.props.category}&apiKey=${this.props.apikey}&page=${this.state.page + 1}&pageSize=${this.state.pagesize}`

        let data = await fetch(url);
        let parseData = await data.json()
        // this.setState({
        //     loading: true
        // })
        this.setState({
            page: this.state.page + 1,
            article: this.state.article.concat(parseData.articles),
            totalResults: parseData.totalResults,
            loading: false

        })
    };





    render() {
        return (
            <>
                <h3 className='my-4 text-center'><b>NewsMonkey - Top {this.props.category} Headlines</b></h3>
                {this.state.loading && <Loding />}

                <InfiniteScroll
                    dataLength={this.state.article.length}
                    next={this.fetchMoreData}
                    hasMore={this.state.article.length !== this.state.totalResults}
                    loader={<Loding />}
                >

                    <div className="container">

                        <div className="row">
                            {!this.state.loading && this.state.article.map((element) => {

                                return <div className="col-md-3" key={element.url}>
                                    <Newsitem title={(element.title ? element.title : "No Title").slice(0, 45) + "..."} description={(element.description ? element.description : "No Description").slice(0, 88) + "..."} url={element.url} urlToImage={element.urlToImage ? element.urlToImage : this.state.defaultImgUrl} author={element.author} name={(!element.source.name ? "Unknown" : element.source.name)} date={element.publishedAt} />
                                </div>

                            })}


                        </div>
                    </div>
                </InfiniteScroll>
                {/* <div className="page ">
                    <button className="prev" style={this.state.page <= 1 ? { visibility: "hidden" } : { visibility: "visible" }} onClick={this.tooglePrev}>&#8592;Prev</button>
                    <button className='next' style={this.state.page + 1 > Math.ceil(this.state.totalResults / this.state.pagesize) ? { visibility: "hidden" } : { visibility: "visible" }} onClick={this.toogleNext}>Next&#8594;</button>
                </div> */}
            </>

        )
    }
}
