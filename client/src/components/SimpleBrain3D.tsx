import React, { useRef, useEffect, useState } from 'react';
// @ts-ignore
import * as THREE from 'three';
// @ts-ignore
import Delaunator from 'delaunator';
import gsap from 'gsap';

// Define Fragment class for shattering effect
class Fragment {
  v0: [number, number];
  v1: [number, number];
  v2: [number, number];
  box!: { x: number; y: number; w: number; h: number };
  centroid!: [number, number];
  canvas!: HTMLCanvasElement;
  ctx!: CanvasRenderingContext2D | null;

  constructor(v0: [number, number], v1: [number, number], v2: [number, number], sourceImage: HTMLImageElement) {
    this.v0 = v0;
    this.v1 = v1;
    this.v2 = v2;
    this.computeBoundingBox();
    this.computeCentroid();
    this.createCanvas();
    this.clip(sourceImage);
  }

  computeBoundingBox() {
    const xMin = Math.min(this.v0[0], this.v1[0], this.v2[0]);
    const xMax = Math.max(this.v0[0], this.v1[0], this.v2[0]);
    const yMin = Math.min(this.v0[1], this.v1[1], this.v2[1]);
    const yMax = Math.max(this.v0[1], this.v1[1], this.v2[1]);
    this.box = { x: xMin, y: yMin, w: Math.max(1, xMax - xMin), h: Math.max(1, yMax - yMin) };
  }

  computeCentroid() {
    const x = (this.v0[0] + this.v1[0] + this.v2[0]) / 3;
    const y = (this.v0[1] + this.v1[1] + this.v2[1]) / 3;
    this.centroid = [x, y];
  }

  createCanvas() {
    this.canvas = document.createElement("canvas");
    this.canvas.width = this.box.w;
    this.canvas.height = this.box.h;
    this.canvas.className = "brain-fragment";
    Object.assign(this.canvas.style, {
      position: "absolute",
      left: this.box.x + "px",
      top: this.box.y + "px",
      width: this.box.w + "px",
      height: this.box.h + "px",
      transformStyle: "preserve-3d",
      backfaceVisibility: "hidden",
      pointerEvents: "none",
    });
    this.ctx = this.canvas.getContext("2d");
  }

  clip(sourceImage: HTMLImageElement) {
    // draw clipped portion of the source image into this fragment canvas
    const that = this;
    // create a temporary image
    const tempImg = new Image();
    tempImg.onload = function () {
      if (!that.ctx) return;
      
      // create clipping path (triangle)
      that.ctx.save();
      that.ctx.beginPath();
      that.ctx.moveTo(that.v0[0] - that.box.x, that.v0[1] - that.box.y);
      that.ctx.lineTo(that.v1[0] - that.box.x, that.v1[1] - that.box.y);
      that.ctx.lineTo(that.v2[0] - that.box.x, that.v2[1] - that.box.y);
      that.ctx.closePath();
      that.ctx.clip();

      // draw the portion of the source image that intersects with this triangle
      that.ctx.drawImage(
        tempImg,
        that.box.x,
        that.box.y,
        that.box.w,
        that.box.h,
        0,
        0,
        that.box.w,
        that.box.h
      );
      that.ctx.restore();
    };
    tempImg.src = sourceImage.src;
  }
}

const SimpleBrain3D = () => {
  const mountRef = useRef<HTMLDivElement>(null);
  const brainRef = useRef<THREE.Group | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const animationRef = useRef<number>(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const brainImageRef = useRef<HTMLImageElement | null>(null);
  const fragmentsRef = useRef<Fragment[]>([]);
  const animatingRef = useRef(false);
  const [showThreeJS, setShowThreeJS] = useState(true);

  // Cleanup function for Three.js
  const cleanupThreeJS = () => {
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
    }
    if (rendererRef.current) {
      rendererRef.current.dispose();
    }
    if (mountRef.current && rendererRef.current) {
      mountRef.current.removeChild(rendererRef.current.domElement);
    }
  };

  // Cleanup function for fragments
  const cleanupFragments = () => {
    (fragmentsRef.current || []).forEach((f) => {
      try {
        f.canvas.remove();
      } catch (e) {}
    });
    fragmentsRef.current = [];
  };

  // Initialize Three.js brain
  const initThreeJS = () => {
    if (!mountRef.current) return;

    // Scene setup
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0B0F19);
    sceneRef.current = scene;

    // Camera setup
    const camera = new THREE.PerspectiveCamera(75, mountRef.current.clientWidth / mountRef.current.clientHeight, 0.1, 1000);
    camera.position.z = 5;
    cameraRef.current = camera;

    // Renderer setup
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(mountRef.current.clientWidth, mountRef.current.clientHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    mountRef.current.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // Create a simple brain-like shape using spheres and torus
    const brainGroup = new THREE.Group();
    
    // Main brain sphere
    const brainGeometry = new THREE.SphereGeometry(1.5, 32, 32);
    const brainMaterial = new THREE.MeshPhongMaterial({ 
      color: 0x4B00FF,
      emissive: 0x00FFE7,
      emissiveIntensity: 0.2,
      shininess: 100,
      transparent: true,
      opacity: 0.8
    });
    const brainMesh = new THREE.Mesh(brainGeometry, brainMaterial);
    brainGroup.add(brainMesh);

    // Add some brain-like structures
    const torusGeometry = new THREE.TorusGeometry(1, 0.3, 16, 100);
    const torusMaterial = new THREE.MeshPhongMaterial({ 
      color: 0x00FFE7,
      emissive: 0x4B00FF,
      emissiveIntensity: 0.3,
      transparent: true,
      opacity: 0.6
    });
    const torus = new THREE.Mesh(torusGeometry, torusMaterial);
    torus.rotation.x = Math.PI / 2;
    brainGroup.add(torus);

    // Add some smaller spheres to represent neurons
    const neuronGeometry = new THREE.SphereGeometry(0.2, 16, 16);
    const neuronMaterial = new THREE.MeshPhongMaterial({ 
      color: 0xFFFFFF,
      emissive: 0x00FFE7,
      emissiveIntensity: 0.5
    });

    for (let i = 0; i < 20; i++) {
      const neuron = new THREE.Mesh(neuronGeometry, neuronMaterial);
      const angle = Math.random() * Math.PI * 2;
      const radius = 1.2 + Math.random() * 0.5;
      neuron.position.set(
        Math.cos(angle) * radius,
        (Math.random() - 0.5) * 2,
        Math.sin(angle) * radius
      );
      brainGroup.add(neuron);
    }

    scene.add(brainGroup);
    brainRef.current = brainGroup;

    // Add lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0x00FFE7, 1);
    directionalLight.position.set(5, 5, 5);
    scene.add(directionalLight);

    const pointLight = new THREE.PointLight(0x4B00FF, 1, 100);
    pointLight.position.set(-5, -5, -5);
    scene.add(pointLight);

    // Animation loop
    const animate = () => {
      animationRef.current = requestAnimationFrame(animate);
      
      if (brainRef.current) {
        brainRef.current.rotation.x += 0.005;
        brainRef.current.rotation.y += 0.007;
        
        // Add subtle floating movement
        brainRef.current.position.y = Math.sin(Date.now() * 0.001) * 0.1;
      }
      
      if (rendererRef.current && cameraRef.current && sceneRef.current) {
        rendererRef.current.render(sceneRef.current, cameraRef.current);
      }
    };
    
    animate();

    // Handle resize
    const handleResize = () => {
      if (!mountRef.current || !cameraRef.current || !rendererRef.current) return;
      
      cameraRef.current.aspect = mountRef.current.clientWidth / mountRef.current.clientHeight;
      cameraRef.current.updateProjectionMatrix();
      rendererRef.current.setSize(mountRef.current.clientWidth, mountRef.current.clientHeight);
    };
    
    window.addEventListener('resize', handleResize);
    
    // Cleanup function
    return () => {
      window.removeEventListener('resize', handleResize);
      cleanupThreeJS();
    };
  };

  // Render brain to image for shattering
  const renderBrainToImage = () => {
    if (!mountRef.current || !rendererRef.current || !sceneRef.current || !cameraRef.current) return;

    // Render the scene to get the brain visualization
    rendererRef.current.render(sceneRef.current, cameraRef.current);
    
    // Create image from the rendered scene
    const img = new Image();
    img.src = rendererRef.current.domElement.toDataURL('image/png');
    img.width = mountRef.current.clientWidth;
    img.height = mountRef.current.clientHeight;
    img.style.position = "absolute";
    img.style.left = "0px";
    img.style.top = "0px";
    img.style.cursor = "pointer";
    img.className = "brain-image";
    return img;
  };

  // Place brain image in container
  const placeBrainImage = () => {
    cleanupFragments();
    const container = containerRef.current;
    if (!container || !mountRef.current) return;

    // Remove existing image
    const old = container.querySelector("img.brain-image");
    if (old) {
      old.removeEventListener("click", handleBrainClick as EventListener);
      container.removeChild(old);
    }

    // Create new brain image
    const img = renderBrainToImage();
    if (!img) return;
    
    brainImageRef.current = img;
    img.addEventListener("click", handleBrainClick as EventListener);
    img.style.width = mountRef.current.clientWidth + "px";
    img.style.height = mountRef.current.clientHeight + "px";

    // Clear container and add image
    container.style.width = mountRef.current.clientWidth + "px";
    container.style.height = mountRef.current.clientHeight + "px";
    container.style.position = "relative";
    container.appendChild(img);
  };

  // Handle brain click for shattering effect
  function handleBrainClick(ev: Event) {
    if (animatingRef.current || !brainImageRef.current || !containerRef.current) return;
    animatingRef.current = true;

    // Hide Three.js scene
    setShowThreeJS(false);
    
    // Get the brain image
    const img = brainImageRef.current;
    if (!img) {
      animatingRef.current = false;
      return;
    }

    // Compute click position relative to the image
    const box = img.getBoundingClientRect();
    const clickX = (ev as MouseEvent).clientX - box.left;
    const clickY = (ev as MouseEvent).clientY - box.top;

    // Create vertices (center + rings) for triangulation
    const vertices: [number, number][] = [];
    vertices.push([clickX, clickY]);
    const rings = [
      { r: 20, c: 6 },
      { r: 80, c: 10 },
      { r: 150, c: 12 },
      { r: 600, c: 12 },
    ];
    rings.forEach((ring) => {
      const { r: radius, c: count } = ring;
      const variance = radius * 0.25;
      for (let i = 0; i < count; i++) {
        const a = (i / count) * Math.PI * 2;
        const x = Math.cos(a) * radius + clickX + randomRange(-variance, variance);
        const y = Math.sin(a) * radius + clickY + randomRange(-variance, variance);
        vertices.push([clamp(x, 0, img.width), clamp(y, 0, img.height)]);
      }
    });

    // Triangulate with Delaunator
    // @ts-ignore
    const delaunay = Delaunator.from(vertices);
    const triangles = delaunay.triangles; // indices into vertices

    // Create fragments
    for (let t = 0; t < triangles.length; t += 3) {
      const i0 = triangles[t + 0];
      const i1 = triangles[t + 1];
      const i2 = triangles[t + 2];
      const p0 = vertices[i0];
      const p1 = vertices[i1];
      const p2 = vertices[i2];
      const frag = new Fragment(p0, p1, p2, img);
      fragmentsRef.current.push(frag);
      containerRef.current.appendChild(frag.canvas);
    }

    // Remove the main image
    try {
      img.removeEventListener("click", handleBrainClick as EventListener);
      img.remove();
    } catch (err) {}

    // Animate fragments
    const tl = gsap.timeline({
      onComplete: () => {
        // Cleanup fragments
        cleanupFragments();
        
        // Show Three.js scene again after a delay
        setTimeout(() => {
          setShowThreeJS(true);
          animatingRef.current = false;
        }, 60);
      },
    });

    fragmentsRef.current.forEach((frag) => {
      const dx = frag.centroid[0] - clickX;
      const dy = frag.centroid[1] - clickY;
      const d = Math.sqrt(dx * dx + dy * dy);
      const angleX = 12 * Math.sign(dy);
      const angleY = 60 * -Math.sign(dx);
      const delay = (d * 0.0028) * randomRange(0.85, 1.15);

      // Bring nearer fragments above
      frag.canvas.style.zIndex = String(Math.floor(1000 - d));

      tl.to(
        frag.canvas,
        {
          duration: 0.9,
          z: -600,
          rotationX: angleX,
          rotationY: angleY,
          ease: "power2.in",
          delay,
        },
        0
      );
      tl.to(
        frag.canvas,
        {
          duration: 0.45,
          opacity: 0,
          delay: delay + 0.45,
        },
        0
      );
    });
  }

  // Utility functions
  function randomRange(min: number, max: number) {
    return min + (max - min) * Math.random();
  }
  
  function clamp(x: number, a: number, b: number) {
    return x < a ? a : x > b ? b : x;
  }

  // Initialize Three.js on mount
  useEffect(() => {
    const cleanup = initThreeJS();
    
    // Place brain image after a short delay to ensure rendering
    const timer = setTimeout(() => {
      placeBrainImage();
    }, 1000);
    
    return () => {
      if (cleanup) cleanup();
      clearTimeout(timer);
      cleanupFragments();
    };
  }, []);

  return (
    <div 
      ref={containerRef} 
      className="w-full h-full relative"
      style={{ width: '100%', height: '100%' }}
    >
      {showThreeJS && (
        <div 
          ref={mountRef} 
          className="w-full h-full"
          style={{ width: '100%', height: '100%' }}
        />
      )}
    </div>
  );
};

export default SimpleBrain3D;