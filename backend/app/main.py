from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import requests

app = FastAPI()

# Allow CORS for frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],  # Vite dev server
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

ESPN_BASE_URL = "http://site.api.espn.com/apis/site/v2/sports"


@app.get("/api/scoreboard/{sport}/{league}")
async def get_scoreboard(sport: str, league: str):
    try:
        response = requests.get(f"{ESPN_BASE_URL}/{sport}/{league}/scoreboard")
        response.raise_for_status()
        return response.json()
    except requests.RequestException as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/api/news/{sport}/{league}")
async def get_news(sport: str, league: str, limit: int = 10):
    try:
        response = requests.get(
            f"{ESPN_BASE_URL}/{sport}/{league}/news", params={"limit": limit}
        )
        response.raise_for_status()
        return response.json()
    except requests.RequestException as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/api/teams/{sport}/{league}")
async def get_teams(sport: str, league: str):
    try:
        response = requests.get(f"{ESPN_BASE_URL}/{sport}/{league}/teams")
        response.raise_for_status()
        return response.json()
    except requests.RequestException as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/api/schedule/{sport}/{league}")
async def get_schedule(sport: str, league: str, dates: str = None):
    try:
        params = {}
        if dates:
            params["dates"] = dates
        response = requests.get(
            f"{ESPN_BASE_URL}/{sport}/{league}/scoreboard", params=params
        )
        response.raise_for_status()
        return response.json()
    except requests.RequestException as e:
        raise HTTPException(status_code=500, detail=str(e))


# Add more endpoints as needed, e.g., for player stats
@app.get("/api/athletes/{sport}/{league}")
async def get_athletes(sport: str, league: str, limit: int = 50):
    try:
        response = requests.get(
            f"{ESPN_BASE_URL}/{sport}/{league}/athletes", params={"limit": limit}
        )
        response.raise_for_status()
        return response.json()
    except requests.RequestException as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/api/rankings/{sport}/{league}")
async def get_rankings(sport: str, league: str):
    try:
        response = requests.get(f"{ESPN_BASE_URL}/{sport}/{league}/rankings")
        response.raise_for_status()
        return response.json()
    except requests.RequestException as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/api/standings/{sport}/{league}")
async def get_standings(sport: str, league: str):
    try:
        response = requests.get(f"{ESPN_BASE_URL}/{sport}/{league}/standings")
        response.raise_for_status()
        return response.json()
    except requests.RequestException as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/api/game/{sport}/{league}/{event_id}")
async def get_game_details(sport: str, league: str, event_id: str):
    try:
        # Assuming summary endpoint, but may need to find the correct one
        response = requests.get(
            f"http://site.api.espn.com/apis/site/v2/sports/{sport}/{league}/summary?event={event_id}"
        )
        response.raise_for_status()
        return response.json()
    except requests.RequestException as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/api/team/{sport}/{league}/{team_id}")
async def get_team_details(sport: str, league: str, team_id: str):
    try:
        response = requests.get(f"{ESPN_BASE_URL}/{sport}/{league}/teams/{team_id}")
        response.raise_for_status()
        return response.json()
    except requests.RequestException as e:
        raise HTTPException(status_code=500, detail=str(e))


if __name__ == "__main__":
    import uvicorn

    uvicorn.run(app, host="0.0.0.0", port=8000)
