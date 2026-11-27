import { useState,useEffect } from "react";
import './index.css'

const Flight_Countdown = ({ departure_date, departure_time }) => {
    const [time, setTime] = useState(Date.now());

    useEffect(() => {
        const timer = setInterval(() => {
            setTime(Date.now());
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    const departure = new Date(`${departure_date}T${departure_time}`);
    const difference = departure - time;

    if (difference <= 0) {
        return <p>Flight Departed</p>;
    }

    const seconds = Math.floor(difference / 1000);
    const days = Math.floor(seconds / 86400);
    const hours = Math.floor((seconds % 86400) / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const remainingseconds = seconds % 60;

    return (
    
        <div className="count_down_timer_container">
          

            <div className="count_down_timer_days">
             DAYS : {days}
            </div>

            <div className="count_down_timer_hours">
            HOURS : {hours} 
            </div>

            <div className="count_down_timer_minutes">
            MINUTES : {minutes} 
            </div>

            <div className="count_down_timer_seconds">
             SECONDS : {remainingseconds} 
            </div>

        </div>
    );
};

export default Flight_Countdown;