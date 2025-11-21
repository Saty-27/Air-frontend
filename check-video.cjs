const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'client', 'public', 'AirvVIDEO.mp4');

fs.access(filePath, fs.constants.F_OK, (err) => {
  if (err) {
    console.error('File does not exist:', err);
  } else {
    console.log('File exists');
    
    fs.stat(filePath, (err, stats) => {
      if (err) {
        console.error('Error getting file stats:', err);
      } else {
        console.log('File size:', stats.size, 'bytes');
        console.log('File is readable:', fs.constants.R_OK);
      }
    });
  }
});