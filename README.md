# Server

Node.js based API server built using Express.js
A video watch application. Watch videos and earn stars.

### Install dependencies

```
npm install
```

### Start Server

```
npm start
```

### APIs

1. Get the details of a video by id, the API returns a json object that contains
```
{
    id: <id>,
    title: "",
    description: "",
    url: ""
}
```

2. Submit API called on completion of a video. It should track the video watched for specific user and do all the star calculations (20 stars per video watch). Pass the user email as identifier in the request header
``
x-user-email: "noreply@rocked.us"
``

3. Get leaderboard API. It gives the list of all users with there ranks based on the stars collected by watching videos. Support pagination, filter based on name/gender/department.


