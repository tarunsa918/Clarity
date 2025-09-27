import "./dashboard.css"
function Dashboard({ variant }) {

    if (variant === "mini") {
        return (
            <div >

                <div className="dash">
                    <div className="hero-stats">

                        <div className="card tasks-today">✅ Today</div>
                        <div className="card avg-tasks">📈Average</div>
                        <div className="card completion-rate">% Rate </div>

                    </div>

                    <div className="insights">
                        <div className="card weekly-progress">📅Weekly Progress</div>
                        <div className="streaks-bestday">
                            <div className="card streak">🥇Current Streak</div>
                            <div className="card best-day">⭐Best Day</div>
                        </div>
                    </div>
                    <div className="niggafication">
                        <div className="card productivity-score">⚡Productivity Score</div>
                        <div className="card motivation">🌱 Growth</div>
                    </div>
                    <div className="card overdue-tasks">⏰ Overdue Tasks</div>
                    <div className="card motivation-quote">💡 "Small steps every day!"</div>

                </div>




            </div>

        );
    }
    return (
        <div className="maindash">
            <div className="maindashchild">
                <div className="heading"> <div className="head">Dashboard</div></div>
                
                <div className="top-stats">
                    <div className="card tasks-today">✅ Tasks Today</div>
                    <div className="card avg-tasks">📈Avg Tasks</div>
                    <div className="card completion-rate">🔥Completion %</div>
                    <div className="card due">📌 Due Today</div>
                </div>
                <div className="planner">

                    <div className="card calendar">📅 Mini Calendar</div>
                    <div className="middle">
                        <div className="card agenda">📌 Today’s Agenda</div>
                        <div className="card pomodoro">⏱️ Focus Timer</div>
                    </div>

                    <div className="right">
                        <div className="row-top">
                            <div className="card achievements">🏅 Achievements</div>
                            <div className="card xp-level">⚡ XP / Level</div>
                        </div>
                        <div className="row-bottom">
                            <div className="card quote">💡 Daily Tip / Quote</div>
                        </div>
                    </div>
                </div>


                <div className="analytics">
                    <div className="card productivity-trend">📊 Productivity Trend (Line Chart)</div>
                    <div className="card category-breakdown">🥧 Category Breakdown (Pie Chart)</div>
                </div>

            </div>
        </div>

    );
}
export default Dashboard;
