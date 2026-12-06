import { useState } from "react";
import Header from "@/components/header";
import CryptoTicker from "@/components/crypto-ticker";
import Footer from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";

export default function MintFurniture() {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    category: "",
    metaversePlatforms: [] as string[],
    royaltyPercentage: 5,
    price: "",
    fileUrl: "",
    materials: "",
    dimensions: "",
    furnitureModels: [] as File[],
    textureFiles: [] as File[],
    previewImages: [] as File[],
    thumbnailImage: null as File | null,
    animationFiles: [] as File[]
  });

  const [mintingStep, setMintingStep] = useState(1);
  const [previewMode, setPreviewMode] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<{[key: string]: number}>({});

  const furnitureCategories = [
    "Seating", "Tables", "Storage", "Lighting", "Decor", "Bedroom", "Kitchen", "Office", "Outdoor"
  ];

  const metaversePlatforms = [
    { name: "The Sandbox", icon: "fas fa-cube", supported: true },
    { name: "Decentraland", icon: "fas fa-globe", supported: true },
    { name: "VRChat", icon: "fas fa-vr-cardboard", supported: true },
    { name: "Horizon Worlds", icon: "fas fa-users", supported: true },
    { name: "Roblox", icon: "fas fa-gamepad", supported: true },
    { name: "Minecraft", icon: "fas fa-cubes", supported: true },
    { name: "Fortnite Creative", icon: "fas fa-mountain", supported: true },
    { name: "Custom Worlds", icon: "fas fa-rocket", supported: true }
  ];

  const handlePlatformToggle = (platform: string) => {
    setFormData(prev => ({
      ...prev,
      metaversePlatforms: prev.metaversePlatforms.includes(platform)
        ? prev.metaversePlatforms.filter(p => p !== platform)
        : [...prev.metaversePlatforms, platform]
    }));
  };

  const handleMint = () => {
    // Simulate minting process
    setMintingStep(2);
    setTimeout(() => setMintingStep(3), 2000);
    setTimeout(() => setMintingStep(4), 4000);
  };

  // File upload functionality for furniture assets
  const handleFileUpload = (files: FileList | null, type: 'models' | 'textures' | 'preview' | 'thumbnail' | 'animations') => {
    if (!files) return;
    
    const validFiles = Array.from(files).filter(file => {
      let isValid = false;
      
      switch (type) {
        case 'models':
          isValid = ['.fbx', '.obj', '.gltf', '.glb', '.blend', '.3ds', '.dae'].some(ext => 
            file.name.toLowerCase().endsWith(ext)) && file.size <= 50 * 1024 * 1024; // 50MB
          break;
        case 'textures':
          isValid = file.type.startsWith('image/') && file.size <= 20 * 1024 * 1024; // 20MB
          break;
        case 'preview':
        case 'thumbnail':
          isValid = file.type.startsWith('image/') && file.size <= 10 * 1024 * 1024; // 10MB
          break;
        case 'animations':
          isValid = ['.fbx', '.bvh', '.anim', '.json'].some(ext => 
            file.name.toLowerCase().endsWith(ext)) && file.size <= 25 * 1024 * 1024; // 25MB
          break;
      }
      
      if (!isValid) {
        showNotification(`${file.name} is not a valid ${type} file or exceeds size limit`, 'error');
      }
      return isValid;
    });

    if (validFiles.length === 0) return;

    // Simulate upload progress
    validFiles.forEach((file, index) => {
      const fileKey = `${type}-${file.name}-${index}`;
      setUploadProgress(prev => ({ ...prev, [fileKey]: 0 }));
      
      const interval = setInterval(() => {
        setUploadProgress(prev => {
          const progress = prev[fileKey] + Math.random() * 20 + 10;
          if (progress >= 100) {
            clearInterval(interval);
            setTimeout(() => {
              setUploadProgress(prev => {
                const newProgress = { ...prev };
                delete newProgress[fileKey];
                return newProgress;
              });
            }, 1000);
            return { ...prev, [fileKey]: 100 };
          }
          return { ...prev, [fileKey]: progress };
        });
      }, 200);
    });

    // Update form data
    setFormData(prev => {
      switch (type) {
        case 'models':
          return { ...prev, furnitureModels: [...prev.furnitureModels, ...validFiles] };
        case 'textures':
          return { ...prev, textureFiles: [...prev.textureFiles, ...validFiles] };
        case 'preview':
          return { ...prev, previewImages: [...prev.previewImages, ...validFiles] };
        case 'animations':
          return { ...prev, animationFiles: [...prev.animationFiles, ...validFiles] };
        case 'thumbnail':
          return { ...prev, thumbnailImage: validFiles[0] };
        default:
          return prev;
      }
    });

    showNotification(`${validFiles.length} ${type} file(s) uploaded successfully`, 'success');
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
  };

  const handleDrop = (e: React.DragEvent, type: 'models' | 'textures' | 'preview' | 'thumbnail' | 'animations') => {
    e.preventDefault();
    setDragOver(false);
    handleFileUpload(e.dataTransfer.files, type);
  };

  const removeFile = (type: 'models' | 'textures' | 'preview' | 'thumbnail' | 'animations', index?: number) => {
    setFormData(prev => {
      switch (type) {
        case 'models':
          return { ...prev, furnitureModels: prev.furnitureModels.filter((_, i) => i !== index) };
        case 'textures':
          return { ...prev, textureFiles: prev.textureFiles.filter((_, i) => i !== index) };
        case 'preview':
          return { ...prev, previewImages: prev.previewImages.filter((_, i) => i !== index) };
        case 'animations':
          return { ...prev, animationFiles: prev.animationFiles.filter((_, i) => i !== index) };
        case 'thumbnail':
          return { ...prev, thumbnailImage: null };
        default:
          return prev;
      }
    });
  };

  const showNotification = (message: string, type: 'success' | 'error' | 'info' = 'info') => {
    const notification = document.createElement('div');
    notification.className = `fixed top-20 right-4 z-50 p-4 rounded-lg shadow-lg backdrop-blur-md border transition-all duration-300 ${
      type === 'success' ? 'bg-green-500/20 border-green-500/30 text-green-400' :
      type === 'error' ? 'bg-red-500/20 border-red-500/30 text-red-400' :
      'bg-blue-500/20 border-blue-500/30 text-blue-400'
    }`;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
      notification.style.opacity = '0';
      setTimeout(() => notification.remove(), 300);
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white font-inter">
      <CryptoTicker />
      <Header />
      
      <main className="pt-32 pb-20 px-6">
        <div className="container mx-auto max-w-6xl">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="font-orbitron font-black text-4xl md:text-6xl mb-6 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Mint Virtual Furniture
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Create and deploy furniture NFTs across multiple metaverse platforms. Your designs become tradeable assets in virtual worlds.
            </p>
          </div>

          {mintingStep === 1 && (
            <div className="grid lg:grid-cols-2 gap-12">
              {/* Form Section */}
              <div>
                <Card className="glassmorphism border-cyan-400/30">
                  <CardHeader>
                    <CardTitle className="font-orbitron text-2xl text-cyan-400">Create Your Furniture NFT</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <Tabs defaultValue="basic" className="w-full">
                      <TabsList className="grid w-full grid-cols-3">
                        <TabsTrigger value="basic">Basic Info</TabsTrigger>
                        <TabsTrigger value="design">Design</TabsTrigger>
                        <TabsTrigger value="deployment">Deploy</TabsTrigger>
                      </TabsList>
                      
                      <TabsContent value="basic" className="space-y-4">
                        <div>
                          <Label htmlFor="name">Furniture Name</Label>
                          <Input
                            id="name"
                            value={formData.name}
                            onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                            placeholder="e.g., Cyberpunk Gaming Chair"
                            className="glassmorphism border-slate-600"
                          />
                        </div>
                        
                        <div>
                          <Label htmlFor="description">Description</Label>
                          <Textarea
                            id="description"
                            value={formData.description}
                            onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                            placeholder="Describe your furniture piece and its unique features"
                            className="glassmorphism border-slate-600"
                            rows={4}
                          />
                        </div>
                        
                        <div>
                          <Label htmlFor="category">Category</Label>
                          <Select onValueChange={(value) => setFormData(prev => ({ ...prev, category: value }))}>
                            <SelectTrigger className="glassmorphism border-slate-600">
                              <SelectValue placeholder="Select furniture category" />
                            </SelectTrigger>
                            <SelectContent>
                              {furnitureCategories.map(category => (
                                <SelectItem key={category} value={category.toLowerCase()}>
                                  {category}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        
                        <div>
                          <Label htmlFor="price">Initial Price (ETH)</Label>
                          <Input
                            id="price"
                            type="number"
                            step="0.01"
                            value={formData.price}
                            onChange={(e) => setFormData(prev => ({ ...prev, price: e.target.value }))}
                            placeholder="0.1"
                            className="glassmorphism border-slate-600"
                          />
                        </div>
                      </TabsContent>
                      
                      <TabsContent value="design" className="space-y-6">
                        {/* 3D Model Upload Section */}
                        <div>
                          <Label className="text-white font-medium">3D Model Files</Label>
                          <p className="text-sm text-gray-400 mb-4">Upload your furniture 3D models (.fbx, .obj, .gltf, .glb, .blend - Max 50MB each)</p>
                          
                          <div
                            className={`border-2 border-dashed rounded-lg p-8 text-center transition-all ${
                              dragOver 
                                ? 'border-cyan-400 bg-cyan-500/10' 
                                : 'border-slate-600 hover:border-cyan-500/50'
                            }`}
                            onDragOver={handleDragOver}
                            onDragLeave={handleDragLeave}
                            onDrop={(e) => handleDrop(e, 'models')}
                          >
                            <i className="fas fa-cube text-4xl text-cyan-400 mb-4"></i>
                            <p className="text-lg font-medium text-gray-300 mb-2">Drag & Drop 3D Models Here</p>
                            <p className="text-sm text-gray-500 mb-4">or</p>
                            <input
                              type="file"
                              multiple
                              accept=".fbx,.obj,.gltf,.glb,.blend,.3ds,.dae"
                              onChange={(e) => handleFileUpload(e.target.files, 'models')}
                              className="hidden"
                              id="model-files"
                            />
                            <Button
                              type="button"
                              onClick={() => document.getElementById('model-files')?.click()}
                              className="bg-cyan-500 hover:bg-cyan-600"
                            >
                              <i className="fas fa-plus mr-2"></i>
                              Select 3D Models
                            </Button>
                          </div>
                          
                          {/* Model File Previews */}
                          {formData.furnitureModels.length > 0 && (
                            <div className="space-y-3 mt-4">
                              {formData.furnitureModels.map((file, index) => (
                                <div key={index} className="flex items-center justify-between bg-slate-800 rounded-lg p-3">
                                  <div className="flex items-center space-x-3">
                                    <i className="fas fa-cube text-cyan-400"></i>
                                    <div>
                                      <p className="text-sm font-medium text-gray-300">{file.name}</p>
                                      <p className="text-xs text-gray-500">{(file.size / 1024 / 1024).toFixed(1)}MB</p>
                                    </div>
                                  </div>
                                  <button
                                    onClick={() => removeFile('models', index)}
                                    className="text-red-400 hover:text-red-300"
                                  >
                                    <i className="fas fa-trash text-sm"></i>
                                  </button>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>

                        {/* Texture Files Upload Section */}
                        <div>
                          <Label className="text-white font-medium">Texture & Material Files</Label>
                          <p className="text-sm text-gray-400 mb-4">Upload texture maps, normal maps, and material files (PNG, JPG, WebP - Max 20MB each)</p>
                          
                          <div
                            className={`border-2 border-dashed rounded-lg p-6 text-center transition-all ${
                              dragOver 
                                ? 'border-orange-400 bg-orange-500/10' 
                                : 'border-slate-600 hover:border-orange-500/50'
                            }`}
                            onDragOver={handleDragOver}
                            onDragLeave={handleDragLeave}
                            onDrop={(e) => handleDrop(e, 'textures')}
                          >
                            <i className="fas fa-palette text-3xl text-orange-400 mb-3"></i>
                            <p className="text-gray-300 mb-2">Drop texture files here</p>
                            <input
                              type="file"
                              multiple
                              accept="image/*"
                              onChange={(e) => handleFileUpload(e.target.files, 'textures')}
                              className="hidden"
                              id="texture-files"
                            />
                            <Button
                              type="button"
                              size="sm"
                              onClick={() => document.getElementById('texture-files')?.click()}
                              className="bg-orange-500 hover:bg-orange-600"
                            >
                              Upload Textures
                            </Button>
                          </div>
                          
                          {formData.textureFiles.length > 0 && (
                            <div className="grid grid-cols-2 gap-3 mt-4">
                              {formData.textureFiles.map((file, index) => (
                                <div key={index} className="relative group bg-slate-800 rounded-lg overflow-hidden">
                                  <img
                                    src={URL.createObjectURL(file)}
                                    alt={`Texture ${index + 1}`}
                                    className="w-full h-20 object-cover"
                                  />
                                  <button
                                    onClick={() => removeFile('textures', index)}
                                    className="absolute top-1 right-1 bg-red-500 hover:bg-red-600 text-white rounded-full w-5 h-5 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity text-xs"
                                  >
                                    ×
                                  </button>
                                  <div className="p-2">
                                    <p className="text-xs text-gray-400 truncate">{file.name}</p>
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>

                        {/* Preview Images Upload Section */}
                        <div>
                          <Label className="text-white font-medium">Preview Images</Label>
                          <p className="text-sm text-gray-400 mb-4">Upload showcase images of your furniture (PNG, JPG, WebP - Max 10MB each)</p>
                          
                          <div
                            className={`border-2 border-dashed rounded-lg p-6 text-center transition-all ${
                              dragOver 
                                ? 'border-green-400 bg-green-500/10' 
                                : 'border-slate-600 hover:border-green-500/50'
                            }`}
                            onDragOver={handleDragOver}
                            onDragLeave={handleDragLeave}
                            onDrop={(e) => handleDrop(e, 'preview')}
                          >
                            <i className="fas fa-camera text-3xl text-green-400 mb-3"></i>
                            <p className="text-gray-300 mb-2">Drop preview images here</p>
                            <input
                              type="file"
                              multiple
                              accept="image/*"
                              onChange={(e) => handleFileUpload(e.target.files, 'preview')}
                              className="hidden"
                              id="preview-images"
                            />
                            <Button
                              type="button"
                              size="sm"
                              onClick={() => document.getElementById('preview-images')?.click()}
                              className="bg-green-500 hover:bg-green-600"
                            >
                              Upload Previews
                            </Button>
                          </div>
                          
                          {formData.previewImages.length > 0 && (
                            <div className="grid grid-cols-3 gap-3 mt-4">
                              {formData.previewImages.map((file, index) => (
                                <div key={index} className="relative group">
                                  <img
                                    src={URL.createObjectURL(file)}
                                    alt={`Preview ${index + 1}`}
                                    className="w-full h-24 object-cover rounded-lg"
                                  />
                                  <button
                                    onClick={() => removeFile('preview', index)}
                                    className="absolute top-1 right-1 bg-red-500 hover:bg-red-600 text-white rounded-full w-5 h-5 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity text-xs"
                                  >
                                    ×
                                  </button>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>

                        {/* Thumbnail Selection */}
                        <div>
                          <Label className="text-white font-medium">Main Thumbnail</Label>
                          <p className="text-sm text-gray-400 mb-4">Select a main image for your NFT marketplace listing</p>
                          
                          <div
                            className={`border-2 border-dashed rounded-lg p-4 text-center transition-all ${
                              dragOver 
                                ? 'border-purple-400 bg-purple-500/10' 
                                : 'border-slate-600 hover:border-purple-500/50'
                            }`}
                            onDragOver={handleDragOver}
                            onDragLeave={handleDragLeave}
                            onDrop={(e) => handleDrop(e, 'thumbnail')}
                          >
                            {formData.thumbnailImage ? (
                              <div className="relative">
                                <img
                                  src={URL.createObjectURL(formData.thumbnailImage)}
                                  alt="Thumbnail"
                                  className="w-24 h-24 object-cover rounded-lg mx-auto"
                                />
                                <button
                                  onClick={() => removeFile('thumbnail')}
                                  className="absolute top-0 right-0 bg-red-500 hover:bg-red-600 text-white rounded-full w-5 h-5 flex items-center justify-center transform translate-x-2 -translate-y-2"
                                >
                                  ×
                                </button>
                              </div>
                            ) : (
                              <>
                                <i className="fas fa-image text-2xl text-purple-400 mb-2"></i>
                                <p className="text-gray-300 mb-2">Drop main image here</p>
                                <input
                                  type="file"
                                  accept="image/*"
                                  onChange={(e) => handleFileUpload(e.target.files, 'thumbnail')}
                                  className="hidden"
                                  id="thumbnail-image"
                                />
                                <Button
                                  type="button"
                                  size="sm"
                                  onClick={() => document.getElementById('thumbnail-image')?.click()}
                                  className="bg-purple-500 hover:bg-purple-600"
                                >
                                  Select Thumbnail
                                </Button>
                              </>
                            )}
                          </div>
                        </div>

                        {/* Animation Files Upload Section */}
                        <div>
                          <Label className="text-white font-medium">Animation Files (Optional)</Label>
                          <p className="text-sm text-gray-400 mb-4">Upload animation sequences and rigging files (.fbx, .bvh, .anim - Max 25MB each)</p>
                          
                          <div
                            className={`border-2 border-dashed rounded-lg p-6 text-center transition-all ${
                              dragOver 
                                ? 'border-pink-400 bg-pink-500/10' 
                                : 'border-slate-600 hover:border-pink-500/50'
                            }`}
                            onDragOver={handleDragOver}
                            onDragLeave={handleDragLeave}
                            onDrop={(e) => handleDrop(e, 'animations')}
                          >
                            <i className="fas fa-play text-3xl text-pink-400 mb-3"></i>
                            <p className="text-gray-300 mb-2">Drop animation files here</p>
                            <input
                              type="file"
                              multiple
                              accept=".fbx,.bvh,.anim,.json"
                              onChange={(e) => handleFileUpload(e.target.files, 'animations')}
                              className="hidden"
                              id="animation-files"
                            />
                            <Button
                              type="button"
                              size="sm"
                              onClick={() => document.getElementById('animation-files')?.click()}
                              className="bg-pink-500 hover:bg-pink-600"
                            >
                              Upload Animations
                            </Button>
                          </div>
                          
                          {formData.animationFiles.length > 0 && (
                            <div className="space-y-2 mt-4">
                              {formData.animationFiles.map((file, index) => (
                                <div key={index} className="flex items-center justify-between bg-slate-800 rounded-lg p-2">
                                  <div className="flex items-center space-x-2">
                                    <i className="fas fa-play text-pink-400 text-sm"></i>
                                    <span className="text-sm text-gray-300">{file.name}</span>
                                  </div>
                                  <button
                                    onClick={() => removeFile('animations', index)}
                                    className="text-red-400 hover:text-red-300"
                                  >
                                    <i className="fas fa-trash text-xs"></i>
                                  </button>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                        
                        <div>
                          <Label htmlFor="materials">Materials & Textures</Label>
                          <Input
                            id="materials"
                            value={formData.materials}
                            onChange={(e) => setFormData(prev => ({ ...prev, materials: e.target.value }))}
                            placeholder="e.g., Metal, Leather, LED"
                            className="glassmorphism border-slate-600"
                          />
                        </div>
                        
                        <div>
                          <Label htmlFor="dimensions">Dimensions (Virtual Units)</Label>
                          <Input
                            id="dimensions"
                            value={formData.dimensions}
                            onChange={(e) => setFormData(prev => ({ ...prev, dimensions: e.target.value }))}
                            placeholder="e.g., 2x1x1.5"
                            className="glassmorphism border-slate-600"
                          />
                        </div>
                        
                        <div>
                          <Label>Royalty Percentage</Label>
                          <div className="flex items-center space-x-4">
                            <input
                              type="range"
                              min="0"
                              max="10"
                              value={formData.royaltyPercentage}
                              onChange={(e) => setFormData(prev => ({ ...prev, royaltyPercentage: Number(e.target.value) }))}
                              className="flex-1"
                            />
                            <span className="text-cyan-400 font-bold">{formData.royaltyPercentage}%</span>
                          </div>
                        </div>
                      </TabsContent>
                      
                      <TabsContent value="deployment" className="space-y-4">
                        <div>
                          <Label>Deploy to Metaverse Platforms</Label>
                          <div className="grid grid-cols-2 gap-3 mt-3">
                            {metaversePlatforms.map(platform => (
                              <div
                                key={platform.name}
                                onClick={() => handlePlatformToggle(platform.name)}
                                className={`p-3 rounded-lg cursor-pointer transition-colors border ${
                                  formData.metaversePlatforms.includes(platform.name)
                                    ? 'border-cyan-400 bg-cyan-400/10'
                                    : 'border-slate-600 bg-slate-800/50'
                                }`}
                              >
                                <div className="flex items-center space-x-2">
                                  <i className={`${platform.icon} text-cyan-400`}></i>
                                  <span className="text-sm">{platform.name}</span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                        
                        <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4">
                          <h4 className="font-orbitron font-bold text-blue-400 mb-2">Cross-Platform Benefits</h4>
                          <ul className="text-sm text-gray-300 space-y-1">
                            <li>• Automatic format conversion for each platform</li>
                            <li>• Unified ownership across all worlds</li>
                            <li>• Royalties from all platforms</li>
                            <li>• One-click deployment to multiple worlds</li>
                          </ul>
                        </div>
                      </TabsContent>
                    </Tabs>
                    
                    <div className="flex space-x-4 pt-6">
                      <Button
                        onClick={() => setPreviewMode(!previewMode)}
                        variant="outline"
                        className="flex-1 glassmorphism border-slate-600"
                      >
                        <i className="fas fa-eye mr-2"></i>
                        {previewMode ? 'Edit' : 'Preview'}
                      </Button>
                      <Button
                        onClick={handleMint}
                        disabled={!formData.name || !formData.category || formData.metaversePlatforms.length === 0}
                        className="flex-1 bg-gradient-to-r from-cyan-400 to-blue-500"
                      >
                        <i className="fas fa-cube mr-2"></i>
                        Mint NFT
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Preview Section */}
              <div>
                <Card className="glassmorphism border-purple-500/30">
                  <CardHeader>
                    <CardTitle className="font-orbitron text-2xl text-purple-500">NFT Preview</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="aspect-square bg-gradient-to-br from-slate-800 to-slate-900 rounded-lg mb-6 flex items-center justify-center border border-slate-600">
                      {formData.fileUrl ? (
                        <div className="text-center">
                          <i className="fas fa-cube text-6xl text-cyan-400 mb-4"></i>
                          <p className="text-gray-300">3D Model Preview</p>
                          <p className="text-sm text-gray-500">{formData.fileUrl}</p>
                        </div>
                      ) : (
                        <div className="text-center text-gray-500">
                          <i className="fas fa-upload text-4xl mb-4"></i>
                          <p>Upload 3D model to preview</p>
                        </div>
                      )}
                    </div>
                    
                    <div className="space-y-4">
                      <div>
                        <h3 className="font-orbitron font-bold text-white text-lg">
                          {formData.name || "Furniture Name"}
                        </h3>
                        <p className="text-gray-300 text-sm mt-1">
                          {formData.description || "Description will appear here"}
                        </p>
                      </div>
                      
                      {formData.category && (
                        <Badge className="bg-purple-500/20 text-purple-400">
                          {formData.category}
                        </Badge>
                      )}
                      
                      {formData.price && (
                        <div className="flex justify-between items-center">
                          <span className="text-gray-400">Price:</span>
                          <span className="text-cyan-400 font-bold">{formData.price} ETH</span>
                        </div>
                      )}
                      
                      {formData.metaversePlatforms.length > 0 && (
                        <div>
                          <span className="text-gray-400 text-sm">Available on:</span>
                          <div className="flex flex-wrap gap-2 mt-2">
                            {formData.metaversePlatforms.map(platform => (
                              <Badge key={platform} className="bg-cyan-500/20 text-cyan-400 text-xs">
                                {platform}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      )}
                      
                      {/* Upload Summary */}
                      <div className="border-t border-slate-600 pt-4">
                        <h4 className="text-sm font-medium text-gray-300 mb-3">Upload Status</h4>
                        <div className="space-y-2 text-xs">
                          <div className={`flex items-center space-x-2 ${formData.furnitureModels.length > 0 ? 'text-cyan-400' : 'text-gray-500'}`}>
                            <i className="fas fa-cube"></i>
                            <span>3D Models: {formData.furnitureModels.length}</span>
                          </div>
                          <div className={`flex items-center space-x-2 ${formData.textureFiles.length > 0 ? 'text-orange-400' : 'text-gray-500'}`}>
                            <i className="fas fa-palette"></i>
                            <span>Textures: {formData.textureFiles.length}</span>
                          </div>
                          <div className={`flex items-center space-x-2 ${formData.previewImages.length > 0 ? 'text-green-400' : 'text-gray-500'}`}>
                            <i className="fas fa-camera"></i>
                            <span>Previews: {formData.previewImages.length}</span>
                          </div>
                          <div className={`flex items-center space-x-2 ${formData.thumbnailImage ? 'text-purple-400' : 'text-gray-500'}`}>
                            <i className="fas fa-image"></i>
                            <span>Thumbnail: {formData.thumbnailImage ? '1' : '0'}</span>
                          </div>
                          <div className={`flex items-center space-x-2 ${formData.animationFiles.length > 0 ? 'text-pink-400' : 'text-gray-500'}`}>
                            <i className="fas fa-play"></i>
                            <span>Animations: {formData.animationFiles.length}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}

          {/* Minting Progress */}
          {mintingStep > 1 && (
            <div className="max-w-2xl mx-auto">
              <Card className="glassmorphism border-green-400/30">
                <CardHeader>
                  <CardTitle className="font-orbitron text-2xl text-green-400 text-center">
                    {mintingStep === 2 && "Processing..."}
                    {mintingStep === 3 && "Deploying to Metaverse..."}
                    {mintingStep === 4 && "Minting Complete!"}
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  {mintingStep === 2 && (
                    <div>
                      <div className="animate-spin w-16 h-16 border-4 border-cyan-400 border-t-transparent rounded-full mx-auto mb-6"></div>
                      <p className="text-gray-300">Creating your furniture NFT...</p>
                    </div>
                  )}
                  
                  {mintingStep === 3 && (
                    <div>
                      <div className="animate-pulse w-16 h-16 bg-purple-500 rounded-full mx-auto mb-6 flex items-center justify-center">
                        <i className="fas fa-rocket text-white text-2xl"></i>
                      </div>
                      <p className="text-gray-300">Deploying to {formData.metaversePlatforms.length} platforms...</p>
                    </div>
                  )}
                  
                  {mintingStep === 4 && (
                    <div>
                      <div className="w-16 h-16 bg-green-400 rounded-full mx-auto mb-6 flex items-center justify-center">
                        <i className="fas fa-check text-black text-2xl"></i>
                      </div>
                      <p className="text-gray-300 mb-6">
                        Your furniture NFT has been successfully minted and deployed!
                      </p>
                      <div className="space-y-4">
                        <div className="glassmorphism p-4 rounded-lg">
                          <div className="text-sm text-gray-400">NFT Token ID:</div>
                          <div className="text-cyan-400 font-mono">#FRN-{Math.random().toString(36).substr(2, 9)}</div>
                        </div>
                        <div className="flex space-x-4">
                          <Button className="flex-1 bg-gradient-to-r from-green-400 to-emerald-500">
                            <i className="fas fa-eye mr-2"></i>
                            View in Marketplace
                          </Button>
                          <Button variant="outline" className="flex-1 glassmorphism border-cyan-400/30">
                            <i className="fas fa-share mr-2"></i>
                            Share NFT
                          </Button>
                        </div>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}