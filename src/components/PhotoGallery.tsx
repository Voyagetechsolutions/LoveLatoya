import { useState, useEffect, useRef } from "react";
import { X, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import photo1 from "@/assets/photo1.jpg";
import photo2 from "@/assets/photo2.jpg";
import photo3 from "@/assets/photo3.jpg";
import photo4 from "@/assets/photo4.jpg";

interface Photo {
  id: number;
  src: string;
  alt: string;
  caption: string;
}

const PhotoGallery = () => {
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);
  const galleryRef = useRef<HTMLDivElement>(null);
  
  // Your beautiful memories together
  const photos: Photo[] = [
    {
      id: 1,
      src: photo1,
      alt: "Mirror selfie together",
      caption: "Our perfect mirror moment - love reflected back at us"
    },
    {
      id: 2,
      src: photo2,
      alt: "Walking together",
      caption: "Every step we take, we take together"
    },
    {
      id: 3,
      src: photo3,
      alt: "Happy selfie",
      caption: "Joy captured in a single frame - this is what happiness looks like"
    },
    {
      id: 4,
      src: photo4,
      alt: "Sweet couple moment",
      caption: "In your arms, I found my home"
    }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, index) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              entry.target.classList.add('animate-fade-in');
              entry.target.classList.remove('opacity-0');
            }, index * 200); // Staggered fade-in
          }
        });
      },
      { threshold: 0.1 }
    );

    const photoElements = document.querySelectorAll('.photo-item');
    photoElements.forEach((el) => observer.observe(el));

    return () => {
      photoElements.forEach((el) => observer.unobserve(el));
    };
  }, []);

  return (
    <section className="py-20 px-4 bg-love-cream/50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-romantic text-5xl md:text-6xl text-gradient-romantic mb-4">
            Our Beautiful Memories
          </h2>
          <p className="font-elegant text-xl text-love-deep/80 max-w-2xl mx-auto">
            Every photo tells a story, every moment a treasure we hold dear
          </p>
          <div className="w-24 h-1 bg-gradient-romantic mx-auto rounded-full mt-4"></div>
        </div>
        
        {/* Photo Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {photos.map((photo, index) => (
            <div
              key={photo.id}
              className="photo-item group relative overflow-hidden rounded-2xl shadow-soft hover-romantic cursor-pointer opacity-0 transition-opacity duration-700"
              onClick={() => setSelectedPhoto(photo)}
            >
              <div className="aspect-square relative">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-romantic opacity-0 group-hover:opacity-70 transition-opacity duration-300 flex items-center justify-center">
                  <Heart className="w-12 h-12 text-white animate-heartbeat opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                
                {/* Floating Heart */}
                <div className="absolute top-4 right-4 text-love-red/60 text-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 animate-float-heart">
                  ♥
                </div>
              </div>
              
              {/* Caption Preview */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-love-deep/80 to-transparent p-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <p className="font-elegant text-sm">{photo.caption}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      {/* Photo Modal */}
      {selectedPhoto && (
        <div className="fixed inset-0 bg-love-deep/90 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="relative max-w-4xl max-h-[90vh] bg-white rounded-2xl overflow-hidden shadow-romantic">
            {/* Close Button */}
            <Button
              variant="ghost"
              size="icon"
              className="absolute top-4 right-4 z-10 bg-white/90 hover:bg-white rounded-full"
              onClick={() => setSelectedPhoto(null)}
            >
              <X className="h-6 w-6" />
            </Button>
            
            {/* Image */}
            <img
              src={selectedPhoto.src}
              alt={selectedPhoto.alt}
              className="w-full max-h-[70vh] object-contain"
            />
            
            {/* Caption */}
            <div className="p-6 bg-gradient-dreamy">
              <p className="font-elegant text-lg text-love-deep text-center">
                {selectedPhoto.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default PhotoGallery;