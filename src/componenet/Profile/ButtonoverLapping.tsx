import { OverlayTrigger, Tooltip, Button } from "react-bootstrap";

interface Props {
    date?: Date;
}

const Buttonoverlapping = ({ date }: Props) => {
    
    return (
        <OverlayTrigger
            placement="top"
            overlay={
                <Tooltip id="last-login-tooltip">
                    {date?.toLocaleString() ?? "No login data"}
                </Tooltip>
            }
        >
            <Button variant="outline-primary" size="sm" className="fw-semibold responsive-btn"
            >
                {date
                    ? date.toLocaleDateString()
                    : "N/A"}
            </Button>
        </OverlayTrigger>
    )
}

export default Buttonoverlapping;