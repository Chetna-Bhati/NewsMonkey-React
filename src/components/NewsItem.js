import React from 'react';

const NewsItem = (props) => {
    let { title, description, imageUrl, newsUrl, author, date, source } = props;

    return (
        <div className="my-4">
            <div
                className="card border-0 shadow-lg h-100"
                style={{
                    borderRadius: "20px",
                    overflow: "hidden",
                    transition: "all 0.3s ease"
                }}
                onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateY(-8px)";
                }}
                onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "translateY(0)";
                }}
            >
                <div
                    style={{
                        position: "absolute",
                        top: "10px",
                        right: "10px",
                        zIndex: "1"
                    }}
                >
                    <span
                        className="badge rounded-pill bg-danger px-3 py-2"
                        style={{ fontSize: "12px" }}
                    >
                        {source}
                    </span>
                </div>

                <img
                    src={
                        !imageUrl
                            ? "https://fdn.gsmarena.com/imgroot/news/21/08/xiaomi-smart-home-india-annoucnements/-476x249w4/gsmarena_00.jpg"
                            : imageUrl
                    }
                    className="card-img-top"
                    alt="news"
                    style={{
                        height: "220px",
                        objectFit: "cover"
                    }}
                />

                <div className="card-body d-flex flex-column">
                    <h5
                        className="card-title fw-bold"
                        style={{
                            minHeight: "70px",
                            color: "#222"
                        }}
                    >
                        {title}
                    </h5>

                    <p
                        className="card-text text-secondary"
                        style={{
                            minHeight: "90px"
                        }}
                    >
                        {description
                            ? description.slice(0, 120) + "..."
                            : "No description available"}
                    </p>

                    <p className="card-text mt-auto">
                        <small className="text-muted">
                            By <strong>{!author ? "Unknown" : author}</strong>
                            <br />
                            {new Date(date).toGMTString()}
                        </small>
                    </p>

                    <a
                        rel="noreferrer"
                        href={newsUrl}
                        target="_blank"
                        className="btn btn-danger mt-2"
                        style={{
                            borderRadius: "30px",
                            fontWeight: "600"
                        }}
                    >
                        Read Full Article →
                    </a>
                </div>
            </div>
        </div>
    );
};

export default NewsItem;