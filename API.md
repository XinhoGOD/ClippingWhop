# API Documentation - Clipping Platform

## Base URL
```
http://localhost:3001/api
```

## Campaigns

### Create Campaign
```http
POST /campaigns
Content-Type: application/json

{
  "name": "Campaña de Prueba",
  "requirements": "Buscar momentos emotivos y reacciones sorprendentes"
}

Response: 201
{
  "message": "Campaign created successfully",
  "campaign": {
    "_id": "...",
    "name": "Campaña de Prueba",
    "requirements": "...",
    "status": "draft",
    "createdAt": "...",
    "updatedAt": "..."
  }
}
```

### Get All Campaigns
```http
GET /campaigns

Response: 200
{
  "campaigns": [...]
}
```

### Get Campaign by ID
```http
GET /campaigns/:id

Response: 200
{
  "campaign": {...}
}
```

### Update Campaign
```http
PUT /campaigns/:id
Content-Type: application/json

{
  "name": "Nuevo nombre",
  "requirements": "Nuevos requisitos"
}
```

### Delete Campaign
```http
DELETE /campaigns/:id

Response: 200
{
  "message": "Campaign deleted successfully"
}
```

### Get Campaign Videos
```http
GET /campaigns/:id/videos

Response: 200
{
  "videos": [...]
}
```

### Get Campaign Clips
```http
GET /campaigns/:id/clips

Response: 200
{
  "clips": [...]
}
```

## Videos

### Upload Video
```http
POST /videos/upload
Content-Type: multipart/form-data

Fields:
- video: File (MP4, MOV, AVI)
- campaignId: string

Response: 201
{
  "message": "Video uploaded successfully",
  "video": {...}
}
```

### Get Video by ID
```http
GET /videos/:id

Response: 200
{
  "video": {...}
}
```

### Analyze Video
```http
POST /videos/:id/analyze

Response: 200
{
  "message": "Video analysis started",
  "video": {...}
}
```

### Delete Video
```http
DELETE /videos/:id

Response: 200
{
  "message": "Video deleted successfully"
}
```

## Clips

### Get Clip by ID
```http
GET /clips/:id

Response: 200
{
  "clip": {...}
}
```

### Process Clip
```http
POST /clips/:id/process

Response: 200
{
  "message": "Clip processing started",
  "clip": {...}
}
```

### Delete Clip
```http
DELETE /clips/:id

Response: 200
{
  "message": "Clip deleted successfully"
}
```

### Download Clip
```http
GET /clips/:id/download

Response: 200 (File download)
```

## Status Codes

- `200` - Success
- `201` - Created
- `400` - Bad Request
- `404` - Not Found
- `500` - Internal Server Error

## Video Status Flow

1. `uploaded` - Video uploaded, ready to analyze
2. `analyzing` - AI is analyzing the video
3. `analyzed` - Analysis complete, clips created
4. `processing` - Clips being processed
5. `completed` - All clips ready
6. `error` - Something went wrong

## Clip Status Flow

1. `pending` - Waiting to be processed
2. `processing` - Being cut from source video
3. `completed` - Ready to download
4. `error` - Processing failed
