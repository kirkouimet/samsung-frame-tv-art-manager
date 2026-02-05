# Samsung Frame TV Art Manager

Local web server for managing artwork on a Samsung Frame TV over the local network.

## Server

- **Port:** 7267
- **Managed by:** Servers.app

## API Endpoints

### Frame TV Direct

These endpoints communicate directly with the Frame TV over WebSocket.

#### GET /api/frame/status

Check if TV is in art mode (safe to change artwork) or TV mode (someone watching).

```bash
curl http://localhost:7267/api/frame/status
```

Response:
```json
{
  "isArtMode": true,
  "canChangeArt": true,
  "currentArtwork": {
    "content_id": "MY_F0044",
    "category_id": "MY-C0002",
    ...
  }
}
```

#### GET /api/frame/artwork

Get list of all artwork on the TV.

```bash
curl http://localhost:7267/api/frame/artwork
curl http://localhost:7267/api/frame/artwork?categoryId=MY-C0002
```

#### POST /api/frame/artwork

Upload new artwork to the TV.

```bash
curl -X POST http://localhost:7267/api/frame/artwork \
  -F "file=@/path/to/image.png"
```

Response:
```json
{
  "success": true,
  "contentId": "MY_F0045"
}
```

#### POST /api/frame/artwork/display

Display specific artwork on the TV.

```bash
curl -X POST http://localhost:7267/api/frame/artwork/display \
  -H "Content-Type: application/json" \
  -d '{"contentId": "MY_F0044"}'
```

Response:
```json
{
  "success": true
}
```

#### GET /api/frame/artwork/current

Get the currently displayed artwork content ID.

```bash
curl http://localhost:7267/api/frame/artwork/current
```

Response:
```json
"MY_F0044"
```

#### GET /api/frame/artwork/[contentId]/thumbnail

Get thumbnail image for specific artwork by content ID.

```bash
curl http://localhost:7267/api/frame/artwork/MY_F0044/thumbnail > thumb.jpg
```

#### GET /api/frame/metadata

Get Frame TV device metadata (model, firmware, etc).

```bash
curl http://localhost:7267/api/frame/metadata
```

### Cache

These endpoints work with the local artwork cache for faster access.

#### GET /api/cache/artwork

Get all cached artwork. Auto-fetches from TV if cache is empty/stale.

```bash
curl http://localhost:7267/api/cache/artwork
```

#### GET /api/cache/artwork/refresh

Force refresh the artwork cache from the TV.

```bash
curl http://localhost:7267/api/cache/artwork/refresh
```

#### GET /api/cache/artwork/[id]

Get specific cached artwork by ID.

```bash
curl http://localhost:7267/api/cache/artwork/abc123
```

#### DELETE /api/cache/artwork/[id]

Delete artwork from both the TV and cache.

```bash
curl -X DELETE http://localhost:7267/api/cache/artwork/abc123
```

#### GET /api/cache/artwork/[id]/thumbnail

Get cached thumbnail by artwork ID.

```bash
curl http://localhost:7267/api/cache/artwork/abc123/thumbnail > thumb.jpg
```

## Image Requirements

- **Supported formats:** PNG, JPG/JPEG, BMP, TIF
- **WebP NOT supported** - must convert to PNG/JPG before upload
- **Recommended aspect ratio:** 16:9 for landscape display
- **Resolution:** 1456x816 minimum, 3840x2160 recommended

## Usage Notes

- Always check `/api/frame/status` before pushing new art to avoid interrupting someone watching TV
- `canChangeArt: true` means it's safe to upload/display new artwork
- `canChangeArt: false` means someone is watching TV (not in art mode)
