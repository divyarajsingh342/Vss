
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Download } from "lucide-react";
import { useQuery } from "@tanstack/react-query";

export default function DownloadSection() {
  const { data: files } = useQuery({
    queryKey: ['files'],
    queryFn: async () => {
      const response = await fetch('/api/download-all');
      if (!response.ok) throw new Error('Failed to fetch files');
      return response.json();
    }
  });

  const handleDownload = (filename: string) => {
    const link = document.createElement('a');
    link.href = `/api/download/${filename}`;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section className="py-16 px-4 bg-gradient-to-b from-amber-50 to-white">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-amber-900 mb-4">
            Download Gallery
          </h2>
          <p className="text-lg text-gray-600">
            Download our collection of vintage photographs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {files?.files?.map((filename: string) => (
            <Card key={filename} className="overflow-hidden hover:shadow-lg transition-shadow">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm truncate">{filename}</CardTitle>
              </CardHeader>
              <CardContent>
                <Button 
                  onClick={() => handleDownload(filename)}
                  className="w-full bg-amber-600 hover:bg-amber-700"
                >
                  <Download className="mr-2 h-4 w-4" />
                  Download
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
