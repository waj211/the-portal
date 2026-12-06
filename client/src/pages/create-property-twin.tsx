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
import { Switch } from "@/components/ui/switch";

export default function CreatePropertyTwin() {
  const [formData, setFormData] = useState({
    propertyName: "",
    address: "",
    city: "",
    country: "",
    propertyType: "",
    totalValue: "",
    tokenSupply: "",
    tokenPrice: "",
    description: "",
    features: [] as string[],
    metaverseFeatures: [] as string[],
    virtualTourUrl: "",
    blueprintUrl: "",
    enableRentals: false,
    enableEvents: false,
    enableCommercial: false,
    propertyImages: [] as File[],
    blueprintImages: [] as File[],
    virtualTourImages: [] as File[],
    thumbnailImage: null as File | null
  });

  const [creationStep, setCreationStep] = useState(1);
  const [dragOver, setDragOver] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<{[key: string]: number}>({});

  const propertyTypes = [
    "Residential", "Commercial", "Industrial", "Mixed-Use", "Luxury", "Historic", "Waterfront"
  ];

  const availableFeatures = [
    "Pool", "Gym", "Parking", "Garden", "Balcony", "Elevator", "Security", "Concierge",
    "Rooftop", "Spa", "Theater", "Library", "Wine Cellar", "Smart Home", "Solar Panels"
  ];

  const metaverseFeatures = [
    "Virtual Events Space", "NFT Gallery", "Meeting Rooms", "Gaming Lounge", 
    "Virtual Showroom", "Digital Art Installation", "Crypto Trading Floor", "VR Experience Room"
  ];

  const handleFeatureToggle = (feature: string, type: 'features' | 'metaverseFeatures') => {
    setFormData(prev => ({
      ...prev,
      [type]: prev[type].includes(feature)
        ? prev[type].filter(f => f !== feature)
        : [...prev[type], feature]
    }));
    
    // Visual feedback
    const isSelected = formData[type].includes(feature);
    const message = isSelected 
      ? `Removed ${feature} from property features` 
      : `Added ${feature} to property features`;
    
    // Create temporary notification
    const notification = document.createElement('div');
    notification.className = 'fixed top-20 right-4 bg-purple-500/20 backdrop-blur-md border border-purple-400/30 text-purple-400 px-4 py-2 rounded-lg z-50 transition-all';
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
      notification.style.opacity = '0';
      setTimeout(() => notification.remove(), 300);
    }, 2000);
  };

  const handleCreate = () => {
    // Show success notification
    const notification = document.createElement('div');
    notification.className = 'fixed top-20 right-4 bg-green-500/20 backdrop-blur-md border border-green-400/30 text-green-400 px-4 py-2 rounded-lg z-50';
    notification.textContent = `🏠 Creating ${formData.propertyName || 'Property'} twin...`;
    document.body.appendChild(notification);
    
    setCreationStep(2);
    setTimeout(() => setCreationStep(3), 3000);
    setTimeout(() => {
      setCreationStep(4);
      notification.remove();
    }, 6000);
  };

  const calculateTokens = () => {
    const value = parseFloat(formData.totalValue);
    const supply = parseFloat(formData.tokenSupply);
    if (value && supply) {
      return (value / supply).toFixed(2);
    }
    return "0";
  };

  // Image upload functionality with professional file handling
  const handleImageUpload = (files: FileList | null, type: 'property' | 'blueprint' | 'virtualTour' | 'thumbnail') => {
    if (!files) return;
    
    const validFiles = Array.from(files).filter(file => {
      const isValid = file.type.startsWith('image/') && file.size <= 10 * 1024 * 1024; // 10MB limit
      if (!isValid) {
        showNotification(`${file.name} is not a valid image or exceeds 10MB limit`, 'error');
      }
      return isValid;
    });

    if (validFiles.length === 0) return;

    // Simulate upload progress with realistic timing
    validFiles.forEach((file, index) => {
      const fileKey = `${type}-${file.name}-${index}`;
      setUploadProgress(prev => ({ ...prev, [fileKey]: 0 }));
      
      const interval = setInterval(() => {
        setUploadProgress(prev => {
          const progress = prev[fileKey] + Math.random() * 25 + 5;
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
      }, 150);
    });

    // Update form data
    setFormData(prev => {
      switch (type) {
        case 'property':
          return { ...prev, propertyImages: [...prev.propertyImages, ...validFiles] };
        case 'blueprint':
          return { ...prev, blueprintImages: [...prev.blueprintImages, ...validFiles] };
        case 'virtualTour':
          return { ...prev, virtualTourImages: [...prev.virtualTourImages, ...validFiles] };
        case 'thumbnail':
          return { ...prev, thumbnailImage: validFiles[0] };
        default:
          return prev;
      }
    });

    showNotification(`${validFiles.length} image(s) uploaded successfully`, 'success');
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
  };

  const handleDrop = (e: React.DragEvent, type: 'property' | 'blueprint' | 'virtualTour' | 'thumbnail') => {
    e.preventDefault();
    setDragOver(false);
    handleImageUpload(e.dataTransfer.files, type);
  };

  const removeImage = (type: 'property' | 'blueprint' | 'virtualTour' | 'thumbnail', index?: number) => {
    setFormData(prev => {
      switch (type) {
        case 'property':
          return { ...prev, propertyImages: prev.propertyImages.filter((_, i) => i !== index) };
        case 'blueprint':
          return { ...prev, blueprintImages: prev.blueprintImages.filter((_, i) => i !== index) };
        case 'virtualTour':
          return { ...prev, virtualTourImages: prev.virtualTourImages.filter((_, i) => i !== index) };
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
          <div className="text-center mb-12">
            <h1 className="font-orbitron font-black text-4xl md:text-6xl mb-6 bg-gradient-to-r from-purple-500 to-indigo-600 bg-clip-text text-transparent">
              Create Property Twin
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Create a property twin preview and explore the fractional ownership concept. Tokenization is not connected.
            </p>
          </div>

          {creationStep === 1 && (
            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <Card className="glassmorphism border-purple-500/30">
                  <CardHeader>
                    <CardTitle className="font-orbitron text-2xl text-purple-500">Property Details</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Tabs defaultValue="property" className="w-full">
                      <TabsList className="grid w-full grid-cols-4">
                        <TabsTrigger value="property">Property</TabsTrigger>
                        <TabsTrigger value="tokenization">Tokenization</TabsTrigger>
                        <TabsTrigger value="metaverse">Metaverse</TabsTrigger>
                        <TabsTrigger value="revenue">Revenue</TabsTrigger>
                      </TabsList>
                      
                      <TabsContent value="property" className="space-y-4">
                        <div>
                          <Label htmlFor="propertyName">Property Name</Label>
                          <Input
                            id="propertyName"
                            value={formData.propertyName}
                            onChange={(e) => setFormData(prev => ({ ...prev, propertyName: e.target.value }))}
                            placeholder="e.g., Luxury Marina Tower"
                            className="glassmorphism border-slate-600"
                          />
                        </div>
                        
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <Label htmlFor="address">Address</Label>
                            <Input
                              id="address"
                              value={formData.address}
                              onChange={(e) => setFormData(prev => ({ ...prev, address: e.target.value }))}
                              placeholder="Street address"
                              className="glassmorphism border-slate-600"
                            />
                          </div>
                          <div>
                            <Label htmlFor="city">City</Label>
                            <Input
                              id="city"
                              value={formData.city}
                              onChange={(e) => setFormData(prev => ({ ...prev, city: e.target.value }))}
                              placeholder="City"
                              className="glassmorphism border-slate-600"
                            />
                          </div>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <Label htmlFor="country">Country</Label>
                            <Input
                              id="country"
                              value={formData.country}
                              onChange={(e) => setFormData(prev => ({ ...prev, country: e.target.value }))}
                              placeholder="Country"
                              className="glassmorphism border-slate-600"
                            />
                          </div>
                          <div>
                            <Label htmlFor="propertyType">Property Type</Label>
                            <Select onValueChange={(value) => setFormData(prev => ({ ...prev, propertyType: value }))}>
                              <SelectTrigger className="glassmorphism border-slate-600">
                                <SelectValue placeholder="Select type" />
                              </SelectTrigger>
                              <SelectContent>
                                {propertyTypes.map(type => (
                                  <SelectItem key={type} value={type.toLowerCase()}>
                                    {type}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>
                        </div>
                        
                        <div>
                          <Label htmlFor="description">Description</Label>
                          <Textarea
                            id="description"
                            value={formData.description}
                            onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                            placeholder="Describe the property, its unique features, and intended use"
                            className="glassmorphism border-slate-600"
                            rows={4}
                          />
                        </div>
                        
                        <div>
                          <Label className="text-white font-medium">Property Features</Label>
                          <div className="grid grid-cols-3 gap-3 mt-4">
                            {availableFeatures.map(feature => (
                              <div
                                key={feature}
                                onClick={() => handleFeatureToggle(feature, 'features')}
                                className={`p-4 text-sm rounded-lg cursor-pointer transition-all duration-200 transform hover:scale-105 ${
                                  formData.features.includes(feature)
                                    ? 'bg-purple-500/30 border border-purple-400/70 text-white shadow-lg shadow-purple-500/20'
                                    : 'bg-slate-800/80 border border-slate-600/50 text-gray-300 hover:bg-slate-700/80 hover:border-slate-500'
                                }`}
                              >
                                <div className="text-center font-medium">{feature}</div>
                              </div>
                            ))}
                          </div>
                        </div>
                        
                        {/* Property Images Upload Section */}
                        <div>
                          <Label className="text-white font-medium">Property Images</Label>
                          <p className="text-sm text-gray-400 mb-4">Upload high-quality photos of your property (JPG, PNG, WebP - Max 10MB each)</p>
                          
                          <div
                            className={`border-2 border-dashed rounded-lg p-8 text-center transition-all ${
                              dragOver 
                                ? 'border-purple-400 bg-purple-500/10' 
                                : 'border-slate-600 hover:border-purple-500/50'
                            }`}
                            onDragOver={handleDragOver}
                            onDragLeave={handleDragLeave}
                            onDrop={(e) => handleDrop(e, 'property')}
                          >
                            <i className="fas fa-cloud-upload-alt text-4xl text-purple-400 mb-4"></i>
                            <p className="text-lg font-medium text-gray-300 mb-2">Drag & Drop Images Here</p>
                            <p className="text-sm text-gray-500 mb-4">or</p>
                            <input
                              type="file"
                              multiple
                              accept="image/*"
                              onChange={(e) => handleImageUpload(e.target.files, 'property')}
                              className="hidden"
                              id="property-images"
                            />
                            <Button
                              type="button"
                              onClick={() => document.getElementById('property-images')?.click()}
                              className="bg-purple-500 hover:bg-purple-600"
                            >
                              <i className="fas fa-plus mr-2"></i>
                              Select Images
                            </Button>
                          </div>
                          
                          {/* Property Image Previews */}
                          {formData.propertyImages.length > 0 && (
                            <div className="grid grid-cols-3 gap-4 mt-4">
                              {formData.propertyImages.map((file, index) => (
                                <div key={index} className="relative group">
                                  <div className="aspect-video bg-slate-800 rounded-lg overflow-hidden">
                                    <img
                                      src={URL.createObjectURL(file)}
                                      alt={`Property ${index + 1}`}
                                      className="w-full h-full object-cover"
                                    />
                                  </div>
                                  <button
                                    onClick={() => removeImage('property', index)}
                                    className="absolute top-2 right-2 bg-red-500 hover:bg-red-600 text-white rounded-full w-6 h-6 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                                  >
                                    ×
                                  </button>
                                  <p className="text-xs text-gray-400 mt-1 truncate">{file.name}</p>
                                  <div className="text-xs text-green-400 mt-1">
                                    <i className="fas fa-check-circle mr-1"></i>
                                    Uploaded ({(file.size / 1024 / 1024).toFixed(1)}MB)
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}
                          
                          {/* Upload Progress Indicators */}
                          {Object.entries(uploadProgress).filter(([key]) => key.startsWith('property-')).map(([key, progress]) => (
                            <div key={key} className="mt-4 bg-slate-800 rounded-lg p-3">
                              <div className="flex items-center justify-between mb-2">
                                <span className="text-sm text-gray-300">Uploading {key.split('-')[1]}...</span>
                                <span className="text-sm text-purple-400">{Math.round(progress)}%</span>
                              </div>
                              <div className="w-full bg-slate-700 rounded-full h-2">
                                <div 
                                  className="bg-gradient-to-r from-purple-500 to-indigo-600 h-2 rounded-full transition-all duration-300"
                                  style={{ width: `${progress}%` }}
                                ></div>
                              </div>
                            </div>
                          ))}
                        </div>

                        {/* Thumbnail Selection */}
                        <div>
                          <Label className="text-white font-medium">Main Thumbnail</Label>
                          <p className="text-sm text-gray-400 mb-4">Select a main image that represents your property</p>
                          
                          <div
                            className={`border-2 border-dashed rounded-lg p-6 text-center transition-all ${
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
                                  className="w-32 h-32 object-cover rounded-lg mx-auto"
                                />
                                <button
                                  onClick={() => removeImage('thumbnail')}
                                  className="absolute top-0 right-0 bg-red-500 hover:bg-red-600 text-white rounded-full w-6 h-6 flex items-center justify-center transform translate-x-2 -translate-y-2"
                                >
                                  ×
                                </button>
                              </div>
                            ) : (
                              <>
                                <i className="fas fa-image text-3xl text-purple-400 mb-2"></i>
                                <p className="text-gray-300 mb-2">Drop main image here</p>
                                <input
                                  type="file"
                                  accept="image/*"
                                  onChange={(e) => handleImageUpload(e.target.files, 'thumbnail')}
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
                      </TabsContent>
                      
                      <TabsContent value="tokenization" className="space-y-4">
                        <div>
                          <Label htmlFor="totalValue">Total Property Value (USD)</Label>
                          <Input
                            id="totalValue"
                            type="number"
                            value={formData.totalValue}
                            onChange={(e) => setFormData(prev => ({ ...prev, totalValue: e.target.value }))}
                            placeholder="25000000"
                            className="glassmorphism border-slate-600"
                          />
                        </div>
                        
                        <div>
                          <Label htmlFor="tokenSupply">Total Token Supply</Label>
                          <Input
                            id="tokenSupply"
                            type="number"
                            value={formData.tokenSupply}
                            onChange={(e) => setFormData(prev => ({ ...prev, tokenSupply: e.target.value }))}
                            placeholder="10000"
                            className="glassmorphism border-slate-600"
                          />
                        </div>
                        
                        <div className="glassmorphism p-4 rounded-lg border border-indigo-500/30">
                          <div className="text-center">
                            <div className="text-sm text-gray-400">Price per Token</div>
                            <div className="text-2xl font-orbitron font-bold text-indigo-400">
                              ${calculateTokens()}
                            </div>
                          </div>
                        </div>
                        
                        <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4">
                          <h4 className="font-orbitron font-bold text-yellow-400 mb-2">Ownership and availability</h4>
                          <ul className="text-sm text-gray-300 space-y-1">
                            <li>• Fractional ownership</li>
                            <li className="text-xs text-gray-400">Availability subject to applicable regulations</li>
                            <li>• Trading and distributions are not connected</li>
                            <li>• Ownership record displays are planned</li>
                          </ul>
                        </div>
                      </TabsContent>
                      
                      <TabsContent value="metaverse" className="space-y-4">
                        <div>
                          <Label htmlFor="virtualTourUrl">Virtual Tour URL</Label>
                          <Input
                            id="virtualTourUrl"
                            value={formData.virtualTourUrl}
                            onChange={(e) => setFormData(prev => ({ ...prev, virtualTourUrl: e.target.value }))}
                            placeholder="https://your-virtual-tour.com"
                            className="glassmorphism border-slate-600"
                          />
                        </div>
                        
                        <div>
                          <Label htmlFor="blueprintUrl">3D Blueprint/Model URL</Label>
                          <Input
                            id="blueprintUrl"
                            value={formData.blueprintUrl}
                            onChange={(e) => setFormData(prev => ({ ...prev, blueprintUrl: e.target.value }))}
                            placeholder="https://your-3d-model.glb"
                            className="glassmorphism border-slate-600"
                          />
                        </div>
                        
                        <div>
                          <Label className="text-white font-medium">Metaverse Features</Label>
                          <div className="grid grid-cols-2 gap-3 mt-4">
                            {metaverseFeatures.map(feature => (
                              <div
                                key={feature}
                                onClick={() => handleFeatureToggle(feature, 'metaverseFeatures')}
                                className={`p-4 text-sm rounded-lg cursor-pointer transition-all duration-200 transform hover:scale-105 ${
                                  formData.metaverseFeatures.includes(feature)
                                    ? 'bg-cyan-500/30 border border-cyan-400/70 text-white shadow-lg shadow-cyan-500/20'
                                    : 'bg-slate-800/80 border border-slate-600/50 text-gray-300 hover:bg-slate-700/80 hover:border-slate-500'
                                }`}
                              >
                                <div className="text-center font-medium">{feature}</div>
                              </div>
                            ))}
                          </div>
                        </div>
                        
                        <div className="bg-cyan-500/10 border border-cyan-500/30 rounded-lg p-4">
                          <h4 className="font-orbitron font-bold text-cyan-400 mb-2">Metaverse Integration</h4>
                          <ul className="text-sm text-gray-300 space-y-1">
                            <li>• 1:1 digital replica of physical property</li>
                            <li>• Host virtual events and meetings</li>
                            <li>• Virtual rental settings (prototype)</li>
                            <li>• Cross-platform compatibility</li>
                          </ul>
                        </div>
                        
                        {/* Blueprint Images Upload Section */}
                        <div>
                          <Label className="text-white font-medium">Blueprint & Floor Plans</Label>
                          <p className="text-sm text-gray-400 mb-4">Upload architectural drawings, floor plans, and technical documents</p>
                          
                          <div
                            className={`border-2 border-dashed rounded-lg p-6 text-center transition-all ${
                              dragOver 
                                ? 'border-cyan-400 bg-cyan-500/10' 
                                : 'border-slate-600 hover:border-cyan-500/50'
                            }`}
                            onDragOver={handleDragOver}
                            onDragLeave={handleDragLeave}
                            onDrop={(e) => handleDrop(e, 'blueprint')}
                          >
                            <i className="fas fa-drafting-compass text-3xl text-cyan-400 mb-3"></i>
                            <p className="text-gray-300 mb-2">Drop blueprint images here</p>
                            <input
                              type="file"
                              multiple
                              accept="image/*"
                              onChange={(e) => handleImageUpload(e.target.files, 'blueprint')}
                              className="hidden"
                              id="blueprint-images"
                            />
                            <Button
                              type="button"
                              size="sm"
                              onClick={() => document.getElementById('blueprint-images')?.click()}
                              className="bg-cyan-500 hover:bg-cyan-600"
                            >
                              Upload Blueprints
                            </Button>
                          </div>
                          
                          {formData.blueprintImages.length > 0 && (
                            <div className="grid grid-cols-2 gap-3 mt-4">
                              {formData.blueprintImages.map((file, index) => (
                                <div key={index} className="relative group bg-slate-800 rounded-lg p-2">
                                  <img
                                    src={URL.createObjectURL(file)}
                                    alt={`Blueprint ${index + 1}`}
                                    className="w-full h-24 object-cover rounded"
                                  />
                                  <button
                                    onClick={() => removeImage('blueprint', index)}
                                    className="absolute top-1 right-1 bg-red-500 hover:bg-red-600 text-white rounded-full w-5 h-5 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity text-xs"
                                  >
                                    ×
                                  </button>
                                  <p className="text-xs text-gray-400 mt-1 truncate">{file.name}</p>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>

                        {/* Virtual Tour Assets Upload Section */}
                        <div>
                          <Label className="text-white font-medium">Virtual Tour Assets</Label>
                          <p className="text-sm text-gray-400 mb-4">Upload 360° images, panoramas, and VR tour assets</p>
                          
                          <div
                            className={`border-2 border-dashed rounded-lg p-6 text-center transition-all ${
                              dragOver 
                                ? 'border-green-400 bg-green-500/10' 
                                : 'border-slate-600 hover:border-green-500/50'
                            }`}
                            onDragOver={handleDragOver}
                            onDragLeave={handleDragLeave}
                            onDrop={(e) => handleDrop(e, 'virtualTour')}
                          >
                            <i className="fas fa-vr-cardboard text-3xl text-green-400 mb-3"></i>
                            <p className="text-gray-300 mb-2">Drop VR tour assets here</p>
                            <input
                              type="file"
                              multiple
                              accept="image/*"
                              onChange={(e) => handleImageUpload(e.target.files, 'virtualTour')}
                              className="hidden"
                              id="virtual-tour-images"
                            />
                            <Button
                              type="button"
                              size="sm"
                              onClick={() => document.getElementById('virtual-tour-images')?.click()}
                              className="bg-green-500 hover:bg-green-600"
                            >
                              Upload VR Assets
                            </Button>
                          </div>
                          
                          {formData.virtualTourImages.length > 0 && (
                            <div className="grid grid-cols-2 gap-3 mt-4">
                              {formData.virtualTourImages.map((file, index) => (
                                <div key={index} className="relative group bg-slate-800 rounded-lg overflow-hidden">
                                  <div className="aspect-video">
                                    <img
                                      src={URL.createObjectURL(file)}
                                      alt={`VR Asset ${index + 1}`}
                                      className="w-full h-full object-cover"
                                    />
                                  </div>
                                  <button
                                    onClick={() => removeImage('virtualTour', index)}
                                    className="absolute top-2 right-2 bg-red-500 hover:bg-red-600 text-white rounded-full w-6 h-6 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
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
                      </TabsContent>
                      
                      <TabsContent value="revenue" className="space-y-4">
                        <div className="space-y-4">
                          <div className="flex items-center justify-between">
                            <Label htmlFor="enableRentals">Enable Virtual Rentals</Label>
                            <Switch
                              id="enableRentals"
                              checked={formData.enableRentals}
                              onCheckedChange={(checked) => setFormData(prev => ({ ...prev, enableRentals: checked }))}
                            />
                          </div>
                          
                          <div className="flex items-center justify-between">
                            <Label htmlFor="enableEvents">Enable Event Hosting</Label>
                            <Switch
                              id="enableEvents"
                              checked={formData.enableEvents}
                              onCheckedChange={(checked) => setFormData(prev => ({ ...prev, enableEvents: checked }))}
                            />
                          </div>
                          
                          <div className="flex items-center justify-between">
                            <Label htmlFor="enableCommercial">Commercial Activities</Label>
                            <Switch
                              id="enableCommercial"
                              checked={formData.enableCommercial}
                              onCheckedChange={(checked) => setFormData(prev => ({ ...prev, enableCommercial: checked }))}
                            />
                          </div>
                        </div>
                        
                        <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4">
                          <h4 className="font-orbitron font-bold text-green-400 mb-2">Financial information</h4>
                          <p className="text-sm text-gray-300">
                            This prototype does not provide verified rental or revenue figures.
                          </p>
                        </div>
                      </TabsContent>
                    </Tabs>
                    
                    {/* Creation Status Indicator with Image Upload Summary */}
                    <div className="bg-slate-800/50 border border-slate-600/50 rounded-lg p-4 mt-6">
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="font-medium text-gray-300">Ready to Create?</h4>
                        <Button
                          onClick={() => setFormData({
                            ...formData,
                            propertyName: 'Luxury Downtown Penthouse',
                            totalValue: '2500000',
                            tokenSupply: '1000000'
                          })}
                          size="sm"
                          variant="outline"
                          className="text-xs border-purple-400/50 text-purple-400 hover:bg-purple-400/10"
                        >
                          Fill Demo Data
                        </Button>
                      </div>
                      
                      {/* Required Fields Status */}
                      <div className="grid grid-cols-3 gap-4 mb-4">
                        <div className={`flex items-center space-x-2 ${formData.propertyName ? 'text-green-400' : 'text-gray-500'}`}>
                          <i className={`fas ${formData.propertyName ? 'fa-check-circle' : 'fa-circle'} text-sm`}></i>
                          <span className="text-sm">Property Name</span>
                        </div>
                        <div className={`flex items-center space-x-2 ${formData.totalValue ? 'text-green-400' : 'text-gray-500'}`}>
                          <i className={`fas ${formData.totalValue ? 'fa-check-circle' : 'fa-circle'} text-sm`}></i>
                          <span className="text-sm">Total Value</span>
                        </div>
                        <div className={`flex items-center space-x-2 ${formData.tokenSupply ? 'text-green-400' : 'text-gray-500'}`}>
                          <i className={`fas ${formData.tokenSupply ? 'fa-check-circle' : 'fa-circle'} text-sm`}></i>
                          <span className="text-sm">Token Supply</span>
                        </div>
                      </div>
                      
                      {/* Image Upload Summary */}
                      <div className="border-t border-slate-600/50 pt-3">
                        <h5 className="text-sm font-medium text-gray-300 mb-2">Upload Summary</h5>
                        <div className="grid grid-cols-4 gap-3 text-xs">
                          <div className={`flex items-center space-x-1 ${formData.propertyImages.length > 0 ? 'text-purple-400' : 'text-gray-500'}`}>
                            <i className="fas fa-images"></i>
                            <span>Property: {formData.propertyImages.length}</span>
                          </div>
                          <div className={`flex items-center space-x-1 ${formData.thumbnailImage ? 'text-purple-400' : 'text-gray-500'}`}>
                            <i className="fas fa-image"></i>
                            <span>Thumbnail: {formData.thumbnailImage ? '1' : '0'}</span>
                          </div>
                          <div className={`flex items-center space-x-1 ${formData.blueprintImages.length > 0 ? 'text-cyan-400' : 'text-gray-500'}`}>
                            <i className="fas fa-drafting-compass"></i>
                            <span>Blueprints: {formData.blueprintImages.length}</span>
                          </div>
                          <div className={`flex items-center space-x-1 ${formData.virtualTourImages.length > 0 ? 'text-green-400' : 'text-gray-500'}`}>
                            <i className="fas fa-vr-cardboard"></i>
                            <span>VR Assets: {formData.virtualTourImages.length}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex space-x-4 pt-6">
                      <Button
                        onClick={() => window.history.back()}
                        variant="outline"
                        className="flex-1 glassmorphism border-slate-600/50 bg-slate-800/50 text-gray-300 hover:bg-slate-700/50 hover:border-slate-500 transition-all py-4 text-lg"
                      >
                        <i className="fas fa-arrow-left mr-2"></i>
                        Back
                      </Button>
                      <Button
                        onClick={() => {
                          if (!formData.propertyName || !formData.totalValue || !formData.tokenSupply) {
                            // Show what fields are missing
                            const missing = [];
                            if (!formData.propertyName) missing.push('Property Name');
                            if (!formData.totalValue) missing.push('Total Value');
                            if (!formData.tokenSupply) missing.push('Token Supply');
                            
                            const notification = document.createElement('div');
                            notification.className = 'fixed top-20 right-4 bg-red-500/20 backdrop-blur-md border border-red-400/30 text-red-400 px-4 py-2 rounded-lg z-50';
                            notification.textContent = `Please fill required fields: ${missing.join(', ')}`;
                            document.body.appendChild(notification);
                            
                            setTimeout(() => {
                              notification.style.opacity = '0';
                              setTimeout(() => notification.remove(), 300);
                            }, 3000);
                            return;
                          }
                          handleCreate();
                        }}
                        className={`flex-1 transition-all py-4 text-lg font-medium cursor-pointer ${
                          !formData.propertyName || !formData.totalValue || !formData.tokenSupply
                            ? 'bg-slate-600/50 text-gray-400 hover:bg-slate-600/70'
                            : 'bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-400 hover:to-indigo-500 shadow-lg shadow-purple-500/25'
                        }`}
                      >
                        <i className="fas fa-home mr-2"></i>
                        Create Property Twin
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Summary Panel */}
              <div>
                <Card className="glassmorphism border-indigo-500/30">
                  <CardHeader>
                    <CardTitle className="font-orbitron text-xl text-indigo-400">Property Summary</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <h3 className="font-orbitron font-bold text-white">
                        {formData.propertyName || "Property Name"}
                      </h3>
                      <p className="text-gray-400 text-sm">
                        {formData.city && formData.country ? `${formData.city}, ${formData.country}` : "Location"}
                      </p>
                    </div>
                    
                    {formData.propertyType && (
                      <Badge className="bg-purple-500/20 text-purple-400">
                        {formData.propertyType}
                      </Badge>
                    )}
                    
                    {formData.totalValue && (
                      <div className="flex justify-between">
                        <span className="text-gray-400">Total Value:</span>
                        <span className="text-white font-bold">${parseInt(formData.totalValue).toLocaleString()}</span>
                      </div>
                    )}
                    
                    {formData.tokenSupply && (
                      <div className="flex justify-between">
                        <span className="text-gray-400">Token Supply:</span>
                        <span className="text-white font-bold">{parseInt(formData.tokenSupply).toLocaleString()}</span>
                      </div>
                    )}
                    
                    {formData.totalValue && formData.tokenSupply && (
                      <div className="flex justify-between">
                        <span className="text-gray-400">Price/Token:</span>
                        <span className="text-indigo-400 font-bold">${calculateTokens()}</span>
                      </div>
                    )}
                    
                    {formData.features.length > 0 && (
                      <div>
                        <div className="text-gray-400 text-sm mb-2">Features:</div>
                        <div className="flex flex-wrap gap-1">
                          {formData.features.slice(0, 4).map(feature => (
                            <Badge key={feature} className="bg-slate-700 text-gray-300 text-xs">
                              {feature}
                            </Badge>
                          ))}
                          {formData.features.length > 4 && (
                            <Badge className="bg-slate-700 text-gray-300 text-xs">
                              +{formData.features.length - 4} more
                            </Badge>
                          )}
                        </div>
                      </div>
                    )}
                    
                    {formData.metaverseFeatures.length > 0 && (
                      <div>
                        <div className="text-gray-400 text-sm mb-2">Metaverse:</div>
                        <div className="flex flex-wrap gap-1">
                          {formData.metaverseFeatures.slice(0, 3).map(feature => (
                            <Badge key={feature} className="bg-cyan-500/20 text-cyan-400 text-xs">
                              {feature}
                            </Badge>
                          ))}
                          {formData.metaverseFeatures.length > 3 && (
                            <Badge className="bg-cyan-500/20 text-cyan-400 text-xs">
                              +{formData.metaverseFeatures.length - 3} more
                            </Badge>
                          )}
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>
            </div>
          )}

          {/* Creation Progress */}
          {creationStep > 1 && (
            <div className="max-w-2xl mx-auto">
              <Card className="glassmorphism border-green-400/30">
                <CardHeader>
                  <CardTitle className="font-orbitron text-2xl text-green-400 text-center">
                    {creationStep === 2 && "Creating Property Twin..."}
                    {creationStep === 3 && "Deploying to Blockchain..."}
                    {creationStep === 4 && "Property Twin Created!"}
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  {creationStep === 2 && (
                    <div>
                      <div className="animate-spin w-16 h-16 border-4 border-purple-500 border-t-transparent rounded-full mx-auto mb-6"></div>
                      <p className="text-gray-300">Generating 3D model and smart contracts...</p>
                    </div>
                  )}
                  
                  {creationStep === 3 && (
                    <div>
                      <div className="animate-pulse w-16 h-16 bg-blue-500 rounded-full mx-auto mb-6 flex items-center justify-center">
                        <i className="fas fa-link text-white text-2xl"></i>
                      </div>
                      <p className="text-gray-300">Deploying tokens and creating metaverse twin...</p>
                    </div>
                  )}
                  
                  {creationStep === 4 && (
                    <div>
                      <div className="w-16 h-16 bg-green-400 rounded-full mx-auto mb-6 flex items-center justify-center">
                        <i className="fas fa-check text-black text-2xl"></i>
                      </div>
                      <p className="text-gray-300 mb-6">
                        Your property twin preview is ready to review. No live token was created.
                      </p>
                      <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div className="glassmorphism p-4 rounded-lg">
                            <div className="text-sm text-gray-400">Contract Address</div>
                            <div className="text-cyan-400 font-mono text-sm">0x{Math.random().toString(16).substr(2, 40)}</div>
                          </div>
                          <div className="glassmorphism p-4 rounded-lg">
                            <div className="text-sm text-gray-400">Token Symbol</div>
                            <div className="text-purple-400 font-mono">
                              {formData.propertyName.split(' ').map(w => w[0]).join('').toUpperCase() || 'PROP'}
                            </div>
                          </div>
                        </div>
                        <div className="flex space-x-4">
                          <Button className="flex-1 bg-gradient-to-r from-green-400 to-emerald-500">
                            <i className="fas fa-eye mr-2"></i>
                            View Property
                          </Button>
                          <Button 
                            variant="outline" 
                            className="flex-1 glassmorphism border-purple-500/30 hover:bg-purple-500/10 transition-all"
                            onClick={() => {
                              // Open metaverse experience for this property
                              const metaverseWindow = window.open('', '_blank', 'width=1200,height=800');
                              if (metaverseWindow) {
                                metaverseWindow.document.write(`
                                  <!DOCTYPE html>
                                  <html><head><title>Property Metaverse Tour</title>
                                  <style>
                                    body { background: linear-gradient(135deg, #0f172a, #1e293b); color: white; 
                                           font-family: Arial; text-align: center; padding: 4rem; }
                                    .title { font-size: 2rem; margin-bottom: 2rem; 
                                             background: linear-gradient(45deg, #8b5cf6, #06b6d4); 
                                             -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
                                    .info { background: rgba(30, 41, 59, 0.8); padding: 2rem; border-radius: 12px; 
                                            border: 1px solid rgba(139, 92, 246, 0.3); margin: 2rem 0; }
                                    .btn { background: linear-gradient(45deg, #8b5cf6, #06b6d4); border: none; 
                                           color: white; padding: 1rem 2rem; border-radius: 8px; cursor: pointer; margin: 1rem; }
                                  </style></head>
                                  <body>
                                    <div class="title">🏠 ${formData.propertyName || 'Property'} Virtual Tour</div>
                                    <div class="info">
                                      <p>Experience your property in virtual reality across multiple metaverse platforms.</p>
                                      <p><strong>Location:</strong> ${formData.address || 'N/A'}, ${formData.city || 'N/A'}</p>
                                      <p><strong>Type:</strong> ${formData.propertyType || 'Property'}</p>
                                    </div>
                                    <button class="btn" onclick="window.open('https://www.sandbox.game', '_blank')">🏰 Open in Sandbox</button>
                                    <button class="btn" onclick="window.open('https://play.decentraland.org', '_blank')">🌍 Open in Decentraland</button>
                                    <button class="btn" onclick="window.open('https://vrchat.com', '_blank')">🥽 Open in VRChat</button>
                                  </body></html>
                                `);
                                metaverseWindow.document.close();
                              }
                            }}
                          >
                            <i className="fas fa-vr-cardboard mr-2"></i>
                            Enter Metaverse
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