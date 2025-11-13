const mongoose = require('mongoose');
const path = require('path');
const fs = require('fs');

// Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/clipping')
  .then(async () => {
    console.log('✅ Connected to MongoDB');
    
    // Define Clip model
    const clipSchema = new mongoose.Schema({
      title: String,
      status: String,
      outputPath: String
    }, { strict: false });
    
    const Clip = mongoose.model('Clip', clipSchema);
    
    // Find all pending clips
    const clips = await Clip.find({ status: 'pending' });
    console.log(`📊 Found ${clips.length} clips with status 'pending'`);
    
    // Get all files in output directory
    const outputDir = path.resolve(__dirname, '../output');
    console.log(`📁 Output directory: ${outputDir}`);
    
    if (!fs.existsSync(outputDir)) {
      console.log('❌ Output directory does not exist');
      process.exit(1);
    }
    
    const files = fs.readdirSync(outputDir).filter(f => f.endsWith('.mp4'));
    console.log(`📹 Found ${files.length} MP4 files in output directory`);
    
    // Update each clip
    for (const clip of clips) {
      // Find a matching file (for now just assign them in order)
      if (files.length > 0) {
        const file = files.shift(); // Take first file
        const outputPath = path.join(outputDir, file);
        
        clip.status = 'completed';
        clip.outputPath = outputPath;
        await clip.save();
        
        console.log(`✅ Updated clip: "${clip.title}" -> ${file}`);
      }
    }
    
    console.log('🎉 Update completed!');
    process.exit(0);
  })
  .catch(err => {
    console.error('❌ Error:', err);
    process.exit(1);
  });
