# Problem 6: Architecture Design (Live Scoreboard Update Scenario)

## Assumption towards the Scenario
- All Authenticated & Authorized User has Permission to Increase the Score in Leaderboard Upon Completing a 'Quest' in the System.
- User Information & Leaderboard Score are Stored in the Database.
- The System is Constructed on Premis Rather than using Cloud Technologies or Third Party Services.
- The live system update is only Supported by Websocket without External Technologies.
- System is scaled to sufficiently support multiple concurrent users and is open for further scaling.

## System Flow (With Architecture Diagram)

### Flow Description:
1. User Logged In Into the System with their Login Credentials and System Issue a JWT Token to the User (In Cookie).
2. System Displays a List of Quest to the User.
3. User Complete the Quest and Press on Complete Button.
4. System Validate the JWT Token and Score of the Quest.
5. System Call Update API to Save the Latest Score in the Database, update the caching (Potentially Redis - write through method) and Stream the Latest Result on the Leaderboard upon Calculation of Latest Score is Completed through Relevant Algorithm.

### APIs Required:
1. Update User Score  
   - Endpoint: `POST /score/update`  
   - Request Body:  
     ```json
     {
       "user_id": "integer",
       "jwt_token": "string",
       "score_increment": "integer"
     }
     ```
   - Validation:
     - `jwt_token` must be verified for authenticity.
     - `score_delta` must be positive.
   - Response:
     ```json
     {
       "status": "success",
       "new_score": 120
     }
     ```
   - Processing Steps:
        a. Verify JWT token.
        b. Update user's score in the database.
        c. Update Redis cache of top 10 scores.
        d. Broadcast new top 10 leaderboard via WebSocket.

2. Get Top Scores  
   - Endpoint: `GET /score/top`  
   - Query Parameter (optional): `limit=10, page=1` [Based on Number of Users Shown on Leaderboard OR API Pagination]
   - Response:
     ```json
     [
       { "user_id": "user1", "score": 200 },
       { "user_id": "user2", "score": 180 },
       ...
     ]
     ```
   - Processing Steps:
        a. Check Redis cache for leaderboard.
        b. If cache miss, query database, update cache.

3. Live Scoreboard Updates
   - Use `WebSockets` to broadcast top 10 scores whenever there is an update.
   - Clients subscribe to `wss:{URL}/score/stream` 
   - Processing Steps:
    
    a. Subscribe clients to /score/stream.

    b. When score updates occur:

    c. Update Redis cache.

    d. Broadcast updated top 10 leaderboard to all connected clients.

    Sample Data Models:
        {
            "user_id": "integer",
            "score": "integer"
        }

    Leaderboard Cache:
    
        Key: leaderboard:top10

        Value: Sorted Set with score as score and user_id as member.

    Sample Data Models (Redis):

        ZADD leaderboard:top10 200 user1

        ZADD leaderboard:top10 180 user2

4. Brief Architecture Diagram

<img src = "image1.png"/>

## Further Improvement
 
a. Implement optimistic locking or database transactions when updating user scores to prevent race conditions.

b. Consider message queue (e.g., Kafka, RabbitMQ) internally for decoupling score updates from broadcast.

c. Rate-limit score update API to prevent abuse or accidental mass score increments.

d. Implement retry mechanism for failed database/cache updates.

e. Consider incremental score aggregation for heavy load instead of recalculating total score each time.