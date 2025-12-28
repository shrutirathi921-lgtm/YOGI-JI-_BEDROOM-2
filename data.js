var APP_DATA = {
  "scenes": [
    {
      "id": "0-bed",
      "name": "BED",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        },
        {
          "tileSize": 512,
          "size": 4096
        }
      ],
      "faceSize": 4096,
      "initialViewParameters": {
        "yaw": 0.002282964936092924,
        "pitch": -0.019414733057711686,
        "fov": 1.4010588678110822
      },
      "linkHotspots": [
        {
          "yaw": 0.2383589273742448,
          "pitch": 0.4658803074490887,
          "rotation": 15.707963267948973,
          "target": "1-tv-unit"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-tv-unit",
      "name": "TV UNIT",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        },
        {
          "tileSize": 512,
          "size": 4096
        }
      ],
      "faceSize": 4096,
      "initialViewParameters": {
        "yaw": -0.012375873510160673,
        "pitch": -0.009157326066748794,
        "fov": 1.4010588678110822
      },
      "linkHotspots": [
        {
          "yaw": -0.012375426130713407,
          "pitch": 0.23763819538145015,
          "rotation": 3.141592653589793,
          "target": "0-bed"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "Project Title",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": false,
    "fullscreenButton": true,
    "viewControlButtons": true
  }
};
