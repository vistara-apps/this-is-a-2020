import React, { useState } from 'react'
import { Play, Download, Wand2, Settings, Upload, Mic } from 'lucide-react'
import Card from './ui/Card'
import Button from './ui/Button'
import Input from './ui/Input'
import Textarea from './ui/Textarea'
import Select from './ui/Select'

const VideoCreator = ({ user }) => {
  const [script, setScript] = useState('')
  const [aspectRatio, setAspectRatio] = useState('16:9')
  const [voiceStyle, setVoiceStyle] = useState('professional')
  const [isGenerating, setIsGenerating] = useState(false)
  const [generatedVideo, setGeneratedVideo] = useState(null)
  const [scenes, setScenes] = useState([])

  const aspectRatios = [
    { value: '16:9', label: 'YouTube (16:9)' },
    { value: '9:16', label: 'TikTok/Stories (9:16)' },
    { value: '1:1', label: 'Instagram Square (1:1)' }
  ]

  const voiceStyles = [
    { value: 'professional', label: 'Professional' },
    { value: 'casual', label: 'Casual' },
    { value: 'energetic', label: 'Energetic' },
    { value: 'calm', label: 'Calm' }
  ]

  const handleGenerateVideo = async () => {
    if (!script.trim()) return
    
    setIsGenerating(true)
    
    // Simulate AI processing
    await new Promise(resolve => setTimeout(resolve, 3000))
    
    // Mock generated scenes
    const mockScenes = [
      {
        id: 1,
        order: 1,
        text: script.substring(0, 100) + '...',
        duration: 3,
        mediaType: 'stock-video',
        thumbnail: '/api/placeholder/320/180'
      },
      {
        id: 2,
        order: 2,
        text: script.substring(100, 200) + '...',
        duration: 4,
        mediaType: 'animation',
        thumbnail: '/api/placeholder/320/180'
      }
    ]
    
    setScenes(mockScenes)
    setGeneratedVideo({
      id: Date.now(),
      title: 'Generated Video',
      aspectRatio,
      duration: 7,
      url: '/api/placeholder/640/360',
      scenes: mockScenes
    })
    setIsGenerating(false)
  }

  const VideoPreview = () => (
    <div className="w-full max-w-2xl mx-auto">
      <div className={`relative bg-black rounded-lg overflow-hidden ${
        aspectRatio === '16:9' ? 'aspect-video' :
        aspectRatio === '9:16' ? 'aspect-[9/16]' :
        'aspect-square'
      }`}>
        {generatedVideo ? (
          <div className="w-full h-full flex items-center justify-center bg-gray-900">
            <div className="text-center text-white">
              <Play className="w-16 h-16 mx-auto mb-4 opacity-80" />
              <p className="text-lg">Generated Video Preview</p>
              <p className="text-sm opacity-70">{aspectRatio} • {generatedVideo.duration}s</p>
            </div>
          </div>
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gray-100">
            <div className="text-center text-gray-500">
              <Video className="w-16 h-16 mx-auto mb-4" />
              <p>Video preview will appear here</p>
            </div>
          </div>
        )}
      </div>
      
      {generatedVideo && (
        <div className="flex justify-center space-x-4 mt-6">
          <Button variant="primary">
            <Play className="w-4 h-4 mr-2" />
            Play
          </Button>
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
          <Button variant="outline">
            <Settings className="w-4 h-4 mr-2" />
            Edit
          </Button>
        </div>
      )}
    </div>
  )

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h1 className="text-3xl font-semibold text-text-primary">Create AI Video</h1>
        <p className="text-text-secondary mt-2">Transform your script into engaging video content</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Input Panel */}
        <div className="lg:col-span-1 space-y-6">
          <Card>
            <h2 className="text-xl font-semibold mb-4">Script & Settings</h2>
            
            <Textarea
              label="Video Script"
              placeholder="Enter your video script here. Be descriptive about the visuals you want..."
              value={script}
              onChange={(e) => setScript(e.target.value)}
              rows={6}
              className="mb-4"
              required
            />
            
            <Select
              label="Aspect Ratio"
              options={aspectRatios}
              value={aspectRatio}
              onChange={(e) => setAspectRatio(e.target.value)}
              className="mb-4"
            />
            
            <Select
              label="Voice Style"
              options={voiceStyles}
              value={voiceStyle}
              onChange={(e) => setVoiceStyle(e.target.value)}
              className="mb-6"
            />
            
            <Button
              variant="primary"
              className="w-full"
              onClick={handleGenerateVideo}
              disabled={!script.trim() || isGenerating}
            >
              {isGenerating ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Generating...
                </>
              ) : (
                <>
                  <Wand2 className="w-4 h-4 mr-2" />
                  Generate Video
                </>
              )}
            </Button>
          </Card>

          {/* Upload Media */}
          <Card>
            <h3 className="text-lg font-semibold mb-4">Upload Custom Media</h3>
            <Button variant="outline" className="w-full mb-2">
              <Upload className="w-4 h-4 mr-2" />
              Upload Images
            </Button>
            <Button variant="outline" className="w-full">
              <Mic className="w-4 h-4 mr-2" />
              Upload Audio
            </Button>
          </Card>
        </div>

        {/* Preview Panel */}
        <div className="lg:col-span-2">
          <Card>
            <h2 className="text-xl font-semibold mb-6">Video Preview</h2>
            <VideoPreview />
          </Card>

          {/* Scene Timeline */}
          {scenes.length > 0 && (
            <Card className="mt-6">
              <h3 className="text-lg font-semibold mb-4">Scene Timeline</h3>
              <div className="space-y-3">
                {scenes.map((scene) => (
                  <div key={scene.id} className="flex items-center space-x-4 p-4 border border-gray-200 rounded-lg">
                    <div className="w-16 h-12 bg-gray-200 rounded overflow-hidden">
                      <div className="w-full h-full bg-gradient-to-br from-blue-400 to-purple-500"></div>
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">Scene {scene.order}</p>
                      <p className="text-xs text-text-secondary truncate">{scene.text}</p>
                      <p className="text-xs text-text-secondary">{scene.duration}s • {scene.mediaType}</p>
                    </div>
                    <Button variant="outline" size="sm">Edit</Button>
                  </div>
                ))}
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}

export default VideoCreator