import { Card } from "react-bootstrap";
import { Link } from "react-router-dom";
import { Article } from "../types/Article";

interface Props {
    article: Article;
}

const ArticleCard: React.FC<Props> = ({ article }) => {
    return (
        <Link to={`/articles/${article.id}`} style={{ textDecoration: "none", color: "inherit" }}>
            <Card className="h-100 shadow-sm border-0 hover-shadow transition" style={{ cursor: "pointer" }}>
                <Card.Img
                    variant="top"
                    src={article.image_url}
                    alt={article.title}
                    style={{
                        height: "200px",
                        objectFit: "cover",
                        borderTopLeftRadius: "0.5rem",
                        borderTopRightRadius: "0.5rem",
                    }}
                />
                <Card.Body>
                    <Card.Title style={{ fontSize: "1.1rem", fontWeight: "bold" }}>{article.title}</Card.Title>
                    <Card.Subtitle className="mb-2 text-muted" style={{ fontSize: "0.85rem" }}>
                        {new Date(article.published_at).toLocaleDateString()} • {article.news_site}
                    </Card.Subtitle>
                    <Card.Text style={{ fontSize: "0.9rem" }}>{article.summary.slice(0, 120)}...</Card.Text>
                </Card.Body>
            </Card>
        </Link>
    );
};

export default ArticleCard;
