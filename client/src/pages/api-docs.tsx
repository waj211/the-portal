import Header from "@/components/header";
import CryptoTicker from "@/components/crypto-ticker";
import Footer from "@/components/footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function ApiDocs() {
  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  const apiEndpoints = [
    {
      method: "GET",
      endpoint: "/api/marketplace",
      description: "Retrieve all marketplace items",
      response: "Array of NFTs and real estate tokens",
      example: `{
  "items": [
    {
      "id": "1",
      "title": "Bored Ape #7391",
      "type": "nft",
      "price": "45.2 ETH",
      "status": "available"
    }
  ]
}`
    },
    {
      method: "GET",
      endpoint: "/api/properties",
      description: "Get tokenized real estate properties",
      response: "Array of property tokens with metadata",
      example: `{
  "properties": [
    {
      "id": "11",
      "title": "Tokyo Penthouse",
      "location": "Shibuya, Tokyo",
      "status": "example",
      "tokens": 1000
    }
  ]
}`
    },
    {
      method: "POST",
      endpoint: "/api/mint",
      description: "Mint new NFT or property token",
      response: "Transaction hash and token details",
      example: `{
  "transaction_hash": "0x...",
  "token_id": "12345",
  "status": "pending"
}`
    },
    {
      method: "GET",
      endpoint: "/api/metaverse",
      description: "Access metaverse platform integrations",
      response: "Available platforms and connection status",
      example: `{
  "platforms": [
    {
      "name": "Decentraland",
      "status": "connected",
      "plots": 15
    }
  ]
}`
    }
  ];

  return (
    <div className="min-h-screen bg-slate-900 text-white font-inter">
      <CryptoTicker />
      <Header />
      
      <main className="container mx-auto px-6 py-32">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="font-orbitron font-bold text-5xl mb-6 bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
              Developer API
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Build the future of digital assets with The Portal's comprehensive API. 
              Access NFTs, real estate tokens, metaverse integrations, and more.
            </p>
          </div>

          <Tabs defaultValue="overview" className="w-full">
            <TabsList className="grid w-full grid-cols-4 glassmorphism">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="endpoints">Endpoints</TabsTrigger>
              <TabsTrigger value="authentication">Auth</TabsTrigger>
              <TabsTrigger value="examples">Examples</TabsTrigger>
            </TabsList>
            
            <TabsContent value="overview" className="space-y-6">
              <Card className="glassmorphism border-cyan-400/30">
                <CardHeader>
                  <CardTitle className="font-orbitron text-2xl text-cyan-400">Getting Started</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-gray-300">
                    The Portal API provides programmatic access to our digital asset marketplace, 
                    real estate tokenization platform, and metaverse integrations.
                  </p>
                  
                  <div className="grid md:grid-cols-3 gap-4">
                    <div className="glassmorphism p-4 border border-purple-500/30 rounded-lg">
                      <h3 className="font-semibold text-purple-400 mb-2">Base URL</h3>
                      <code className="text-sm bg-slate-800 p-2 rounded block">
                        https://api.theportal.com/v1
                      </code>
                    </div>
                    
                    <div className="glassmorphism p-4 border border-green-500/30 rounded-lg">
                      <h3 className="font-semibold text-green-400 mb-2">Rate Limit</h3>
                      <p className="text-sm">1000 requests/hour</p>
                    </div>
                    
                    <div className="glassmorphism p-4 border border-blue-500/30 rounded-lg">
                      <h3 className="font-semibold text-blue-400 mb-2">Response Format</h3>
                      <p className="text-sm">JSON</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <div className="grid md:grid-cols-2 gap-6">
                <Card className="glassmorphism border-cyan-400/30">
                  <CardHeader>
                    <CardTitle className="text-xl text-cyan-400">Features</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 text-gray-300">
                      <li>• NFT marketplace integration</li>
                      <li>• Real estate tokenization</li>
                      <li>• Metaverse platform connections</li>
                      <li>• Virtual tour access</li>
                      <li>• Trading and minting capabilities</li>
                      <li>• Portfolio management</li>
                    </ul>
                  </CardContent>
                </Card>
                
                <Card className="glassmorphism border-purple-500/30">
                  <CardHeader>
                    <CardTitle className="text-xl text-purple-400">Quick Start</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="bg-slate-800 p-4 rounded-lg">
                      <code className="text-sm text-green-400">
                        curl -X GET \<br/>
                        &nbsp;&nbsp;"https://api.theportal.com/v1/marketplace" \<br/>
                        &nbsp;&nbsp;-H "Authorization: Bearer YOUR_API_KEY"
                      </code>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
            
            <TabsContent value="endpoints" className="space-y-4">
              {apiEndpoints.map((endpoint, index) => (
                <Card key={index} className="glassmorphism border-cyan-400/30">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="flex items-center gap-3">
                        <Badge 
                          className={`${
                            endpoint.method === 'GET' ? 'bg-green-500/20 text-green-400' :
                            endpoint.method === 'POST' ? 'bg-blue-500/20 text-blue-400' :
                            'bg-purple-500/20 text-purple-400'
                          }`}
                        >
                          {endpoint.method}
                        </Badge>
                        <code className="text-cyan-400">{endpoint.endpoint}</code>
                      </CardTitle>
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => copyToClipboard(endpoint.endpoint)}
                      >
                        Copy
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-300 mb-4">{endpoint.description}</p>
                    <div className="bg-slate-800 p-4 rounded-lg">
                      <h4 className="text-sm font-semibold text-purple-400 mb-2">Example Response:</h4>
                      <pre className="text-sm text-gray-300 overflow-x-auto">
                        {endpoint.example}
                      </pre>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>
            
            <TabsContent value="authentication" className="space-y-6">
              <Card className="glassmorphism border-cyan-400/30">
                <CardHeader>
                  <CardTitle className="font-orbitron text-2xl text-cyan-400">API Authentication</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold text-purple-400 mb-3">API Key Authentication</h3>
                    <p className="text-gray-300 mb-4">
                      All API requests require authentication using your API key in the Authorization header.
                    </p>
                    <div className="bg-slate-800 p-4 rounded-lg">
                      <code className="text-green-400">
                        Authorization: Bearer YOUR_API_KEY
                      </code>
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="text-lg font-semibold text-purple-400 mb-3">Getting Your API Key</h3>
                    <ol className="list-decimal list-inside space-y-2 text-gray-300">
                      <li>Create an account on The Portal</li>
                      <li>Navigate to Developer Settings</li>
                      <li>Generate a new API key</li>
                      <li>Store it securely - it won't be shown again</li>
                    </ol>
                  </div>
                  
                  <div className="glassmorphism p-4 border border-yellow-500/30 rounded-lg">
                    <h4 className="text-yellow-400 font-semibold mb-2">Security Note</h4>
                    <p className="text-sm text-gray-300">
                      Never expose your API key in client-side code. Use environment variables 
                      and make requests from your server.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="examples" className="space-y-6">
              <div className="grid gap-6">
                <Card className="glassmorphism border-cyan-400/30">
                  <CardHeader>
                    <CardTitle className="text-xl text-cyan-400">JavaScript Example</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="bg-slate-800 p-4 rounded-lg">
                      <pre className="text-sm text-gray-300 overflow-x-auto">
{`const response = await fetch('https://api.theportal.com/v1/marketplace', {
  headers: {
    'Authorization': 'Bearer YOUR_API_KEY',
    'Content-Type': 'application/json'
  }
});

const data = await response.json();
console.log(data);`}
                      </pre>
                    </div>
                  </CardContent>
                </Card>
                
                <Card className="glassmorphism border-purple-500/30">
                  <CardHeader>
                    <CardTitle className="text-xl text-purple-400">Python Example</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="bg-slate-800 p-4 rounded-lg">
                      <pre className="text-sm text-gray-300 overflow-x-auto">
{`import requests

headers = {
    'Authorization': 'Bearer YOUR_API_KEY',
    'Content-Type': 'application/json'
}

response = requests.get(
    'https://api.theportal.com/v1/marketplace',
    headers=headers
)

data = response.json()
print(data)`}
                      </pre>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
          
          <div className="text-center mt-16">
            <Card className="glassmorphism border-gradient max-w-2xl mx-auto">
              <CardContent className="p-8">
                <h2 className="font-orbitron font-bold text-2xl mb-4">
                  Ready to Build?
                </h2>
                <p className="text-gray-300 mb-6">
                  Get your API key and start building the future of digital assets today.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button className="bg-gradient-to-r from-cyan-400 to-purple-500">
                    <i className="fas fa-key mr-2"></i>
                    Get API Key
                  </Button>
                  <Button variant="outline" className="glassmorphism border-cyan-400/30">
                    <i className="fas fa-code mr-2"></i>
                    View Examples
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}