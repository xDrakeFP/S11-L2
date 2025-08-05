import { useEffect, useState } from "react";
import { Article } from "../types/Article";
import ArticleCard from "../components/ArticleCard";
import { Container, Row, Col, Spinner } from "react-bootstrap";

const Home = () => {
    const [articles, setArticles] = useState<Article[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadArticles = async () => {
            const res = await fetch("https://api.spaceflightnewsapi.net/v4/articles");
            const data = await res.json();
            setArticles(data.results);
            setLoading(false);
        };
        loadArticles();
    }, []);

    if (loading) {
        return (
            <Container className="mt-5 text-center">
                <Spinner animation="border" />
            </Container>
        );
    }

    return (
        <div className="py-5 d-flex justify-content-center">
            <div className="container-lg">
                <h1 className="mb-5 text-center fw-semibold">Spaceflight News</h1>
                <Row className="g-4 justify-content-center">
                    {articles.map((article) => (
                        <Col key={article.id} xs={12} sm={6} md={6} lg={4} xl={3}>
                            <ArticleCard article={article} />
                        </Col>
                    ))}
                </Row>
            </div>
        </div>
    );
};

export default Home;
