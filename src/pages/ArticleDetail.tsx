import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Article } from "../types/Article";
import { Container, Spinner, Button } from "react-bootstrap";

const ArticleDetail = () => {
    const { id } = useParams();
    const [article, setArticle] = useState<Article | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadArticle = async () => {
            const res = await fetch(`https://api.spaceflightnewsapi.net/v4/articles/${id}`);
            const data = await res.json();
            setArticle(data);
            setLoading(false);
        };
        loadArticle();
    }, [id]);

    if (loading) {
        return (
            <Container className="mt-5 text-center">
                <Spinner animation="border" />
            </Container>
        );
    }

    if (!article) {
        return (
            <Container className="mt-5 text-center">
                <p>Articolo non trovato.</p>
                <Link to="/">
                    <Button>⬅ Torna alla Home</Button>
                </Link>
            </Container>
        );
    }

    return (
        <Container className="mt-4">
            <h1>{article.title}</h1>
            <p className="text-muted">
                Pubblicato il {new Date(article.published_at).toLocaleDateString()} su <strong>{article.news_site}</strong>
            </p>
            <img src={article.image_url} alt={article.title} className="img-fluid my-3" />
            <p>{article.summary}</p>
            <a href={article.url} target="_blank" rel="noreferrer" className="btn btn-primary me-2">
                🔗 Articolo originale
            </a>
            <Link to="/">
                <Button variant="secondary">⬅ Torna alla Home</Button>
            </Link>
        </Container>
    );
};

export default ArticleDetail;
