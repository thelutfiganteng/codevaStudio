
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Award, Calendar, Building, ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { AspectRatio } from "@/components/ui/aspect-ratio";

interface Certification {
  id: number;
  title: string;
  issuer: string;
  date: string;
  description: string;
  category: string;
  image: string;
  link?: string;
}

interface CertificationModalProps {
  certification: Certification | null;
  isOpen: boolean;
  onClose: () => void;
}

// Certificate images for visual enhancement (using placeholder images)
const certificateImages = [
  "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?auto=format&fit=crop&w=800&q=80", // Technology image
  "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80", // Circuit board image
  "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=800&q=80", // Code image
  "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?auto=format&fit=crop&w=800&q=80", // Laptop image
  "https://images.unsplash.com/photo-1649972904349-6e44c42644a7?auto=format&fit=crop&w=800&q=80"  // Working image
];

const CertificationModal = ({
  certification,
  isOpen,
  onClose,
}: CertificationModalProps) => {
  if (!certification) return null;

  // Get a consistent image based on certification ID
  const getCertificateImage = (id: number) => {
    const imageIndex = (id - 1) % certificateImages.length;
    return certificateImages[imageIndex];
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold">{certification.title}</DialogTitle>
          <DialogDescription className="flex items-center gap-1">
            <Building className="w-4 h-4" />
            {certification.issuer}
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <Badge variant="outline">{certification.category}</Badge>
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <Calendar className="w-3 h-3" />
              {certification.date}
            </div>
          </div>
          
          <AspectRatio ratio={16 / 9} className="bg-muted rounded-md overflow-hidden">
            <img
              src={getCertificateImage(certification.id)}
              alt={`${certification.title} certificate`}
              className="object-cover w-full h-full"
            />
          </AspectRatio>
          
          <p className="text-muted-foreground">{certification.description}</p>
          
          {certification.link && (
            <div className="flex justify-end">
              <a href={certification.link} target="_blank" rel="noopener noreferrer">
                <Button variant="outline" className="group">
                  View Certificate
                  <ExternalLink className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </a>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default CertificationModal;
