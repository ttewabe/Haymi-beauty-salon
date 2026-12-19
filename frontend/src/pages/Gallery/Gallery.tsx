import React, { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { IoClose } from 'react-icons/io5';
import GalleryCard from '../../components/GalleryCard';
import Images from '../../shared/assets';
import { categories } from '../../constants';
import {
  CategoryButton,
  CategoryScroller,
  GalleryContent,
  GalleryGrid,
  GalleryOverlay,
  GalleryPage,
  GalleryPanel,
  GalleryTitle,
  ModalClose,
  ModalContent,
  ModalImage,
  ModalOverlay,
} from './Gallery.style';

const Gallery: React.FC = () => {
  const [params, setParams] = useSearchParams();
  const initial = params.get('category');
  const valid = categories.find((category) => category.name === initial)?.name ?? 'Haircuts & Trims';
  const [selectedCategory, setSelectedCategory] = useState(valid);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const autoScrollRef = useRef<ReturnType<typeof window.setInterval> | null>(null);
  const isUserScrollingRef = useRef(false);
  const isHoveringRef = useRef(false);
  const scrollDirectionRef = useRef<'left' | 'right'>('right');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    document.body.style.overflow = selectedImage ? 'hidden' : 'unset';
    return () => { document.body.style.overflow = 'unset'; };
  }, [selectedImage]);

  useEffect(() => {
    const startAutoScroll = () => {
      const container = containerRef.current;
      if (!container || isUserScrollingRef.current || isHoveringRef.current) return;
      const maxScroll = container.scrollWidth - container.clientWidth;
      if (scrollDirectionRef.current === 'right') {
        if (container.scrollLeft >= maxScroll - 10) scrollDirectionRef.current = 'left';
        else container.scrollLeft += 3;
      } else {
        if (container.scrollLeft <= 10) scrollDirectionRef.current = 'right';
        else container.scrollLeft -= 3;
      }
    };

    autoScrollRef.current = window.setInterval(startAutoScroll, 80);
    return () => {
      if (autoScrollRef.current) window.clearInterval(autoScrollRef.current);
    };
  }, []);

  const handleUserScroll = () => {
    if (isUserScrollingRef.current) return;
    isUserScrollingRef.current = true;
    if (autoScrollRef.current) {
      window.clearInterval(autoScrollRef.current);
      autoScrollRef.current = null;
    }
    window.setTimeout(() => {
      isUserScrollingRef.current = false;
      autoScrollRef.current = window.setInterval(() => {
        const container = containerRef.current;
        if (!container || isUserScrollingRef.current || isHoveringRef.current) return;
        const maxScroll = container.scrollWidth - container.clientWidth;
        if (container.scrollLeft >= maxScroll - 10) scrollDirectionRef.current = 'left';
        else if (container.scrollLeft <= 10) scrollDirectionRef.current = 'right';
        container.scrollLeft += scrollDirectionRef.current === 'right' ? 3 : -3;
      }, 80);
    }, 50);
  };

  const filtered = categories.find((category) => category.name === selectedCategory)?.images ?? [];

  return (
    <>
      <GalleryPage style={{ backgroundImage: `url(${Images.galleryFixed})` }}>
        <GalleryOverlay />
        <GalleryContent>
          <GalleryTitle>Gallery</GalleryTitle>
          <GalleryPanel>
            <CategoryScroller
              ref={containerRef}
              onScroll={handleUserScroll}
              onWheel={handleUserScroll}
              onTouchMove={handleUserScroll}
              onMouseEnter={() => { isHoveringRef.current = true; }}
              onMouseLeave={() => { isHoveringRef.current = false; }}
            >
              {categories.map((category) => (
                <CategoryButton key={category.name} $isActive={selectedCategory === category.name} onClick={() => { setSelectedCategory(category.name); setParams({}); }}>
                  {category.name}
                </CategoryButton>
              ))}
            </CategoryScroller>
            <GalleryGrid>
              {filtered.map((image) => (
                <GalleryCard key={image} image={image} category={selectedCategory} onClick={() => setSelectedImage(image)} />
              ))}
            </GalleryGrid>
          </GalleryPanel>
        </GalleryContent>
      </GalleryPage>
      {selectedImage && (
        <ModalOverlay onClick={() => setSelectedImage(null)}>
          <ModalContent onClick={(event) => event.stopPropagation()}>
            <ModalClose aria-label="Close image" onClick={() => setSelectedImage(null)}><IoClose size={40} /></ModalClose>
            <ModalImage src={selectedImage} alt="Enlarged view" />
          </ModalContent>
        </ModalOverlay>
      )}
    </>
  );
};

export default Gallery;
