import { useState } from "react"; 
import tokenService from "../services/token.service"; 
import { Link } from "react-router-dom"; 
import { Form, Input, Label } from "reactstrap"; 
import getErrorModal from "./../util/getErrorModal"; 
import getIdFromUrl from "./../util/getIdFromUrl"; 
import useFetchState from "./../util/useFetchState"; 
import { useNavigate } from "react-router-dom"; 
import '../static/css/achievements/achievements.css';

const jwt = tokenService.getLocalAccessToken(); 

export default function AchievementEdit() { 

    const id = getIdFromUrl(2); 
    const emptyAchievement = { 
        id: id==="new" ? null : id, 
        name: "", 
        description: "", 
        photoUrl: "", 
        actualDescription: "", 
        metric: "WINS",
        threshold: 1
    }; 
    
    const [message, setMessage] = useState(null); 
    const [visible, setVisible] = useState(false); 
    const [achievement, setAchievement] = useFetchState( 
        emptyAchievement, `/api/v1/achievements/${id}`, 
        jwt, 
        setMessage, 
        setVisible, 
        id 
    );

    const modal = getErrorModal(setVisible, visible, message); 
    const navigate = useNavigate(); 
    
    function handleSubmit(event) { 
        event.preventDefault(); 
        fetch( 
            "/api/v1/achievements" + (achievement.id ? "/" + achievement.id : ""), 
            { 
                method: achievement.id ? "PUT" : "POST", 
                headers: { 
                    Authorization: `Bearer ${jwt}`, 
                    Accept: "application/json", 
                    "Content-Type": "application/json", 
                }, 
                body: JSON.stringify(achievement), 
            } 
        )
        .then((response) => response.text()) 
        .then((data) => { 
            if(data==="") 
                navigate("/achievements"); 
            else{ 
                let json = JSON.parse(data); 
                if(json.message){ 
                    setMessage(json.message); 
                    setVisible(true); 
                } else {
                    navigate("/achievements"); 
                }
            } 
        }) 
        .catch((message) => alert(message)); 
    }
        
    function handleChange(event) { 
        const target = event.target; 
        const value = target.value; 
        const name = target.name; 
        setAchievement({ 
            ...achievement, 
            [name]: name === "threshold" ? parseInt(value) : value 
        }); 
    }

    return ( 
        <div className="achievement-form-container"> 
            <h2 className="achievement-title"> 
                {achievement.id ? "Edit Achievement" : "Add Achievement"} 
            </h2> 
            <div className="achievement-form-content"> 
                {modal} 
                <Form onSubmit={handleSubmit}> 
                    <div className="achievement-form-group"> 
                        <Label for="name" className="achievement-form-label"> Name </Label> 
                        <Input 
                            type="text" 
                            required 
                            name="name" 
                            id="name" 
                            value={achievement.name || ""} 
                            onChange={handleChange} 
                            className="achievement-form-input" 
                        /> 
                    </div> 

                    <div className="achievement-form-group"> 
                        <Label for="description" className="achievement-form-label"> Description </Label> 
                        <Input 
                            type="text" 
                            required 
                            name="description" 
                            id="description" 
                            value={achievement.description || ""} 
                            onChange={handleChange} 
                            className="achievement-form-input" 
                        /> 
                    </div> 

                    <div className="custom-form-input"> 
                        <Label for="photoUrl" className="custom-form-input-label"> Badge Image Url: </Label> 
                        <Input 
                            type="text" 
                            required 
                            name="photoUrl" 
                            id="photoUrl" 
                            value={achievement.photoUrl || ""} 
                            onChange={handleChange} 
                            className="custom-input" 
                        /> 
                    </div> 

                    <div className="achievement-form-group">
                        <Label for="metric" className="achievement-form-label"> Metric </Label>
                        <Input
                            type="select"
                            name="metric"
                            id="metric"
                            value={achievement.metric || "WINS"}
                            onChange={handleChange}
                            className="achievement-form-input"
                            required
                        >
                            <option value="WINS">Wins</option>
                            <option value="POINTS">Points</option>
                            <option value="MATCHES_PLAYED">Matches Played</option>
                        </Input>
                    </div>

                    <div className="achievement-form-group">
                        <Label for="threshold" className="achievement-form-label"> Threshold </Label>
                        <Input
                            type="number"
                            name="threshold"
                            id="threshold"
                            value={achievement.threshold || 1}
                            onChange={handleChange}
                            className="achievement-form-input"
                            min="1"
                            required
                        />
                    </div>

                    <div className="achievement-buttons"> 
                        <button className="button-save">Save</button> 
                        <Link to={`/achievements`} className="button-cancel" style={{ textDecoration: "none" }}> Cancel </Link> 
                    </div> 
                </Form> 
            </div> 
        </div> 
    ); 
}
