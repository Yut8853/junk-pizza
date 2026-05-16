"use client"

import { useEffect, useRef, useState, useMemo, Suspense, useCallback } from "react"
import { Canvas, useFrame, useThree, extend } from "@react-three/fiber"
import { useTexture, shaderMaterial } from "@react-three/drei"
import { EffectComposer, Bloom, Vignette } from "@react-three/postprocessing"
import * as THREE from "three"
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from "framer-motion"

// ============================================================================
// TYPES
// ============================================================================
interface ImageData {
  id: string
  url: string
  title: string
  titleJa: string
  subtitle: string
  description: string
  quote: string
  quoteAuthor: string
  details: string[]
  story: string
  initialPos: { x: number; y: number; z: number }
  initialScale: number
  initialRotation: number
}

// ============================================================================
// DATA - Much richer content
// ============================================================================
const IMAGES: ImageData[] = [
  {
    id: "margherita",
    url: "/images/pizza-margherita.jpg",
    title: "MARGHERITA",
    titleJa: "マルゲリータ",
    subtitle: "The Original Masterpiece",
    description: "1889年、ナポリの職人ラファエレ・エスポジートが、イタリア王妃マルゲリータに献上した一枚。トマトの赤、モッツァレラの白、バジルの緑。イタリア国旗を模したこの配色は、今も変わらぬ至高のハーモニーを奏でる。",
    quote: "シンプルこそが、究極の洗練である",
    quoteAuthor: "— Leonardo da Vinci",
    details: ["水牛モッツァレラ D.O.P.", "サンマルツァーノトマト", "ジェノベーゼバジル", "E.V.オリーブオイル"],
    story: "カンパニア州の太陽を浴びて育ったサンマルツァーノトマト。その果肉は甘みと酸味の完璧なバランスを持つ。水牛の乳から作られるモッツァレラは、口に入れた瞬間にとろける。この二つの出会いが、世界で最も愛されるピッツァを生んだ。",
    initialPos: { x: -3.5, y: 2.8, z: -25 },
    initialScale: 0.4,
    initialRotation: -8,
  },
  {
    id: "diavola",
    url: "/images/pizza-diavola.jpg",
    title: "DIAVOLA",
    titleJa: "ディアボラ",
    subtitle: "The Devil's Temptation",
    description: "「悪魔」の名を冠するこの一枚は、カラブリア産の辛味サラミが主役。噛むたびに広がるスパイシーな刺激と、とろけるモッツァレラの優しさが絶妙なコントラストを生み出す。",
    quote: "辛さの中に、本当の旨みがある",
    quoteAuthor: "— Marco Rossi, Head Pizzaiolo",
    details: ["スピアナータ・カラブレーゼ", "フィオル・ディ・ラッテ", "唐辛子オイル", "オレガノ"],
    story: "カラブリアの山間部で、何世代にもわたって受け継がれてきた製法で作られるサラミ。唐辛子の辛さは、食べ進めるほどに癖になる。情熱を持つ者だけが、この悪魔の誘惑に勝てる。",
    initialPos: { x: 4.2, y: 1.5, z: -30 },
    initialScale: 0.35,
    initialRotation: 12,
  },
  {
    id: "quattro",
    url: "/images/pizza-quattro.jpg",
    title: "QUATTRO FORMAGGI",
    titleJa: "クワトロフォルマッジ",
    subtitle: "Symphony of Four",
    description: "四種のチーズが織りなす、濃厚なる交響曲。ゴルゴンゾーラの青カビの深み、モッツァレラのミルキーな伸び、パルミジャーノの熟成香、タレッジョのクリーミーさ。",
    quote: "四つの個性が、一つの調和となる",
    quoteAuthor: "— Italian Proverb",
    details: ["ゴルゴンゾーラ D.O.P.", "モッツァレラ", "パルミジャーノ 24ヶ月熟成", "アカシア蜂蜜"],
    story: "イタリア各地から集められた四種のチーズ。それぞれが強い個性を持ちながらも、窯の熱で溶け合う瞬間、一つの完璧な味わいに変わる。仕上げのアカシア蜂蜜が、全ての味を優しくまとめ上げる。",
    initialPos: { x: -4.8, y: -1.2, z: -38 },
    initialScale: 0.42,
    initialRotation: -15,
  },
  {
    id: "chef",
    url: "/images/chef.jpg",
    title: "MAESTRO",
    titleJa: "マエストロ",
    subtitle: "30 Years of Dedication",
    description: "ナポリで30年。マルコ・ロッシは14歳で薪窯の前に立ち、以来一日も休まずピッツァを焼き続けてきた。その手から生まれる一枚一枚に、人生が宿る。",
    quote: "ピッツァは技術ではない。愛だ",
    quoteAuthor: "— Marco Rossi",
    details: ["ナポリ出身", "修行歴30年", "AVPN認定マエストロ", "毎日500枚を焼き上げる"],
    story: "「生地は生きている。毎日違う顔を見せる。だから毎日が学びだ」。マルコの手は、何万回と生地を捏ね、伸ばし、窯に入れてきた。その手が生み出す一枚は、決して機械には作れない温もりを持つ。",
    initialPos: { x: 3.5, y: -2.5, z: -48 },
    initialScale: 0.38,
    initialRotation: 10,
  },
  {
    id: "oven",
    url: "/images/oven.jpg",
    title: "IL FORNO",
    titleJa: "薪窯",
    subtitle: "Where Magic Happens",
    description: "ナポリから取り寄せた溶岩石で組み上げた窯。500度に達する炎が、生地の表面を一瞬で焼き上げ、内側のしっとりとした食感を閉じ込める。",
    quote: "炎は決して嘘をつかない",
    quoteAuthor: "— Neapolitan Wisdom",
    details: ["ナポリ産溶岩石", "窯内温度500度", "焼成時間90秒", "薪は樫の木のみ使用"],
    story: "90秒。それがピッツァの運命を決める時間。職人は炎の色、音、香りで窯の状態を読み取る。温度計では測れない微妙な変化を、長年の経験だけが捉えることができる。",
    initialPos: { x: -2.8, y: 3.2, z: -58 },
    initialScale: 0.45,
    initialRotation: -6,
  },
  {
    id: "interior",
    url: "/images/interior.jpg",
    title: "SPAZIO",
    titleJa: "空間",
    subtitle: "A Journey to Naples",
    description: "表参道の喧騒から一歩足を踏み入れると、そこはナポリの路地裏。煉瓦の壁、銅のランプ、そして窯から漂う薪の香り。大切な人との時間を、特別な空間で。",
    quote: "空間もまた、料理の一部である",
    quoteAuthor: "— FORNO Philosophy",
    details: ["席数28席", "完全予約制", "ペアリングワイン常時50種", "プライベートルーム有"],
    story: "インテリアの一つ一つは、ナポリの職人が手がけたもの。壁の煉瓦は100年以上前の建物から譲り受けた。時を経た素材だけが持つ温もりが、この空間を特別なものにしている。",
    initialPos: { x: 5.2, y: 0.8, z: -68 },
    initialScale: 0.48,
    initialRotation: 8,
  },
]

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://junk-pizza.vercel.app"

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      name: "JUNK PIZZA",
      url: siteUrl,
      inLanguage: "ja-JP",
      description:
        "JUNK PIZZAは、ナポリの伝統と薪窯の技術を茨城で楽しめる、没入感のあるピッツァレストランです。",
    },
    {
      "@type": "Restaurant",
      "@id": `${siteUrl}/#restaurant`,
      name: "JUNK PIZZA",
      url: siteUrl,
      image: IMAGES.map((image) => `${siteUrl}${image.url}`),
      description:
        "茨城で薪窯のナポリピッツァ、職人の技、上質な空間体験を提供するピッツァレストラン。",
      servesCuisine: ["イタリア料理", "ピッツァ", "ナポリピッツァ"],
      areaServed: "茨城県",
      priceRange: "$$$",
      founder: {
        "@type": "Person",
        name: "Marco Rossi",
      },
      hasMenu: {
        "@type": "Menu",
        name: "Signature Pizzas",
        hasMenuSection: [
          {
            "@type": "MenuSection",
            name: "Signature Pizza Collection",
            hasMenuItem: IMAGES.slice(0, 3).map((image) => ({
              "@type": "MenuItem",
              name: image.title,
              description: image.description,
              image: `${siteUrl}${image.url}`,
            })),
          },
        ],
      },
    },
  ],
}

// ============================================================================
// GLOBAL STATE
// ============================================================================
const state = {
  scroll: 0,
  scrollSmooth: 0,
  activeImage: -1,
  mouse: new THREE.Vector2(0, 0),
  target: new THREE.Vector2(0, 0),
}

// ============================================================================
// APPETIZING SHADER - warm, delicious look
// ============================================================================
const AppetizingMaterial = shaderMaterial(
  {
    uTexture: null,
    uTime: 0,
    uActive: 0,
  },
  `
    varying vec2 vUv;
    uniform float uTime;
    uniform float uActive;
    
    void main() {
      vUv = uv;
      vec3 pos = position;
      float breath = sin(uTime * 1.5) * 0.015 * uActive;
      pos.z += breath;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
    }
  `,
  `
    varying vec2 vUv;
    uniform sampler2D uTexture;
    uniform float uTime;
    uniform float uActive;
    
    void main() {
      vec2 uv = vUv;
      float shimmer = sin(uv.y * 30.0 + uTime * 2.0) * 0.002 * uActive;
      uv.x += shimmer;
      vec4 tex = texture2D(uTexture, uv);
      vec3 color = tex.rgb;
      color.r *= 1.05;
      color.g *= 1.02;
      color = pow(color, vec3(0.95));
      color = mix(color, color * vec3(1.1, 1.0, 0.9), uActive * 0.3);
      float vig = 1.0 - smoothstep(0.4, 1.0, length(vUv - 0.5) * 1.3);
      color *= mix(0.85, 1.0, vig);
      gl_FragColor = vec4(color, 1.0);
    }
  `
)

extend({ AppetizingMaterial })

// ============================================================================
// YELLOW FLUID SHADER - Metaball fluid simulation
// ============================================================================
const FluidMaterial = shaderMaterial(
  {
    uTime: 0,
    uMouse: new THREE.Vector2(0.5, 0.5),
    uResolution: new THREE.Vector2(1, 1),
  },
  `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  `
    uniform float uTime;
    uniform vec2 uMouse;
    uniform vec2 uResolution;
    varying vec2 vUv;
    
    float metaball(vec2 uv, vec2 center, float radius) {
      float d = length(uv - center);
      return radius * radius / (d * d + 0.0001);
    }
    
    void main() {
      vec2 uv = vUv;
      float t = uTime * 0.5;
      
      float m = 0.0;
      
      // Mouse blob - large and prominent
      m += metaball(uv, uMouse, 0.25);
      
      // Large flowing blobs with dramatic movement
      vec2 b1 = vec2(0.2 + sin(t * 0.7) * 0.3, 0.3 + cos(t * 0.5) * 0.35);
      m += metaball(uv, b1, 0.22);
      
      vec2 b2 = vec2(0.8 + cos(t * 0.6) * 0.25, 0.7 + sin(t * 0.8) * 0.3);
      m += metaball(uv, b2, 0.2);
      
      vec2 b3 = vec2(0.5 + sin(t * 0.4) * 0.4, 0.2 + cos(t * 0.9) * 0.25);
      m += metaball(uv, b3, 0.18);
      
      vec2 b4 = vec2(0.15 + cos(t * 0.5 + 1.5) * 0.2, 0.8 + sin(t * 0.7) * 0.2);
      m += metaball(uv, b4, 0.16);
      
      vec2 b5 = vec2(0.85 + sin(t * 0.3) * 0.15, 0.5 + cos(t * 0.6 + 2.0) * 0.35);
      m += metaball(uv, b5, 0.15);
      
      // Threshold for blob shape - tighter for more defined edges
      float blob = smoothstep(0.3, 0.6, m);
      
      // Background color - light cream
      vec3 bgColor = vec3(0.98, 0.965, 0.94);
      
      // Strong orange colors with high saturation
      float colorShift = sin(t * 0.4) * 0.5 + 0.5;
      vec3 deepOrange = vec3(0.95, 0.35, 0.0);
      vec3 brightOrange = vec3(1.0, 0.5, 0.0);
      vec3 warmYellow = vec3(1.0, 0.75, 0.2);
      
      // More dramatic color mixing
      vec3 blobColor = mix(deepOrange, brightOrange, colorShift);
      blobColor = mix(blobColor, warmYellow, sin(uv.x * 4.0 + t * 0.8) * 0.4 + 0.3);
      
      // Strong inner core - almost white/yellow center
      float innerGlow = smoothstep(1.0, 3.0, m);
      float coreGlow = smoothstep(3.0, 6.0, m);
      vec3 glowColor = mix(brightOrange, warmYellow, innerGlow);
      vec3 coreColor = vec3(1.0, 0.9, 0.5);
      
      // Final composition with stronger opacity
      vec3 color = mix(bgColor, blobColor, blob * 0.9);
      color = mix(color, glowColor, innerGlow * 0.7);
      color = mix(color, coreColor, coreGlow * 0.5);
      
      // Stronger pulse effect
      color += vec3(0.05, 0.02, 0.0) * sin(t * 2.5) * blob;
      
      gl_FragColor = vec4(color, 1.0);
    }
  `
)

extend({ FluidMaterial })

declare global {
  namespace JSX {
    interface IntrinsicElements {
      appetizingMaterial: React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
        uTexture?: THREE.Texture
        uTime?: number
        uActive?: number
      }
      fluidMaterial: React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
        uTime?: number
        uMouse?: THREE.Vector2
        uResolution?: THREE.Vector2
      }
    }
  }
}

// ============================================================================
// IMAGE PLANE
// ============================================================================
function ImagePlane({ data, index }: { data: ImageData; index: number }) {
  const meshRef = useRef<THREE.Mesh>(null)
  const matRef = useRef<THREE.ShaderMaterial>(null)
  const texture = useTexture(data.url)
  
  const targetPos = useRef(new THREE.Vector3(data.initialPos.x, data.initialPos.y, data.initialPos.z))
  const targetScale = useRef(data.initialScale)
  const targetRotation = useRef(data.initialRotation * Math.PI / 180)

  texture.minFilter = THREE.LinearFilter
  texture.magFilter = THREE.LinearFilter

  useFrame((_, delta) => {
    if (!meshRef.current || !matRef.current) return

    const mesh = meshRef.current
    const mat = matRef.current
    
    const totalSections = IMAGES.length + 1
    const sectionSize = 1 / totalSections
    const heroEnd = sectionSize * 0.8
    const myStart = heroEnd + index * sectionSize * 0.95
    const myPeak = myStart + sectionSize * 0.4
    const myEnd = myStart + sectionSize * 0.85

    const scroll = state.scrollSmooth
    
    let centerProgress = 0
    if (scroll >= myStart && scroll < myPeak) {
      centerProgress = (scroll - myStart) / (myPeak - myStart)
    } else if (scroll >= myPeak && scroll < myEnd) {
      centerProgress = 1 - (scroll - myPeak) / (myEnd - myPeak) * 0.3
    } else if (scroll >= myEnd) {
      centerProgress = 0.7 - (scroll - myEnd) * 2
    }
    centerProgress = Math.max(0, Math.min(1, centerProgress))
    
    const ease = centerProgress * centerProgress * (3 - 2 * centerProgress)
    const baseZ = data.initialPos.z + scroll * 80
    
    if (ease > 0.1) {
      targetPos.current.x = THREE.MathUtils.lerp(data.initialPos.x, 0, ease)
      targetPos.current.y = THREE.MathUtils.lerp(data.initialPos.y, 0, ease)
      targetPos.current.z = baseZ + ease * 12
      targetScale.current = THREE.MathUtils.lerp(data.initialScale, 4.5, ease)
      targetRotation.current = THREE.MathUtils.lerp(data.initialRotation * Math.PI / 180, 0, ease)
    } else {
      targetPos.current.x = data.initialPos.x
      targetPos.current.y = data.initialPos.y
      targetPos.current.z = baseZ
      targetScale.current = data.initialScale
      targetRotation.current = data.initialRotation * Math.PI / 180
    }
    
    const speed = 2.5
    mesh.position.x = THREE.MathUtils.lerp(mesh.position.x, targetPos.current.x, delta * speed)
    mesh.position.y = THREE.MathUtils.lerp(mesh.position.y, targetPos.current.y, delta * speed)
    mesh.position.z = THREE.MathUtils.lerp(mesh.position.z, targetPos.current.z, delta * speed)
    
    const currentScale = mesh.scale.x
    const newScale = THREE.MathUtils.lerp(currentScale, targetScale.current, delta * speed)
    mesh.scale.setScalar(newScale)
    
    mesh.rotation.z = THREE.MathUtils.lerp(mesh.rotation.z, targetRotation.current, delta * speed)
    
    const parallax = 1 - ease
    mesh.position.x += state.mouse.x * 0.15 * parallax
    mesh.position.y += state.mouse.y * 0.08 * parallax
    
    mat.uniforms.uTime.value += delta
    mat.uniforms.uActive.value = THREE.MathUtils.lerp(mat.uniforms.uActive.value, ease, delta * 3)
    
    if (ease > 0.5) {
      state.activeImage = index
    }
  })

  return (
    <mesh 
      ref={meshRef} 
      position={[data.initialPos.x, data.initialPos.y, data.initialPos.z]} 
      scale={data.initialScale}
    >
      <planeGeometry args={[1.6, 1, 16, 16]} />
      {/* @ts-expect-error Custom shader */}
      <appetizingMaterial ref={matRef} uTexture={texture} uTime={0} uActive={0} />
    </mesh>
  )
}

// ============================================================================
// HERO IMAGE - FULLSCREEN PIZZA
// ============================================================================
function HeroImage() {
  const meshRef = useRef<THREE.Mesh>(null)
  const matRef = useRef<THREE.ShaderMaterial>(null)
  const texture = useTexture("/images/hero-pizza.jpg")
  const { viewport } = useThree()

  texture.minFilter = THREE.LinearFilter
  texture.magFilter = THREE.LinearFilter

  useFrame((_, delta) => {
    if (!meshRef.current || !matRef.current) return

    const mesh = meshRef.current
    const mat = matRef.current
    
    const heroSection = 1 / (IMAGES.length + 1) * 0.8
    const progress = Math.min(state.scrollSmooth / heroSection, 1)
    
    const scale = 1 + progress * 0.15
    mesh.scale.set(viewport.width * scale, viewport.height * scale, 1)
    mesh.position.z = -3 - progress * 25
    
    mat.opacity = 1 - progress * progress
    mat.transparent = true
    mat.uniforms.uTime.value += delta
    mat.uniforms.uActive.value = mat.opacity > 0.2 ? 0.6 : 0
  })

  return (
    <mesh ref={meshRef} position={[0, 0, -3]} scale={[viewport.width, viewport.height, 1]}>
      <planeGeometry args={[1, 1, 8, 8]} />
      {/* @ts-expect-error Custom shader */}
      <appetizingMaterial ref={matRef} uTexture={texture} uTime={0} uActive={0.6} transparent />
    </mesh>
  )
}

// ============================================================================
// SAND PARTICLES - Floating grain effect
// ============================================================================
function SandParticles() {
  const count = 800
  const meshRef = useRef<THREE.Points>(null)
  
  const { positions, velocities } = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const velocities = new Float32Array(count * 3)
    
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 40
      positions[i * 3 + 1] = (Math.random() - 0.5) * 30
      positions[i * 3 + 2] = (Math.random() - 0.5) * 100 - 20
      
      velocities[i * 3] = (Math.random() - 0.5) * 0.02
      velocities[i * 3 + 1] = Math.random() * 0.015 + 0.005
      velocities[i * 3 + 2] = (Math.random() - 0.5) * 0.01
    }
    
    return { positions, velocities }
  }, [count])

  useFrame((_, delta) => {
    if (!meshRef.current) return
    
    const pos = meshRef.current.geometry.attributes.position.array as Float32Array
    
    for (let i = 0; i < count; i++) {
      pos[i * 3] += velocities[i * 3] * delta * 60
      pos[i * 3 + 1] += velocities[i * 3 + 1] * delta * 60
      pos[i * 3 + 2] += velocities[i * 3 + 2] * delta * 60 + state.scrollSmooth * 0.5
      
      // Reset particles that go too far
      if (pos[i * 3 + 1] > 15) {
        pos[i * 3 + 1] = -15
        pos[i * 3] = (Math.random() - 0.5) * 40
      }
      if (pos[i * 3 + 2] > 20) {
        pos[i * 3 + 2] = -80
      }
    }
    
    meshRef.current.geometry.attributes.position.needsUpdate = true
  })

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.03}
        color="#c4b8a8"
        transparent
        opacity={0.4}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  )
}

// ============================================================================
// SCENE
// ============================================================================
function Scene() {
  const groupRef = useRef<THREE.Group>(null)

  useFrame((_, delta) => {
    if (!groupRef.current) return
    
    state.mouse.lerp(state.target, delta * 2)
    state.scrollSmooth = THREE.MathUtils.lerp(state.scrollSmooth, state.scroll, delta * 3)
    
    groupRef.current.rotation.y = state.mouse.x * 0.02
    groupRef.current.rotation.x = -state.mouse.y * 0.01
  })

  return (
    <group ref={groupRef}>
      <SandParticles />
      <HeroImage />
      {IMAGES.map((img, i) => (
        <ImagePlane key={img.id} data={img} index={i} />
      ))}
    </group>
  )
}

// ============================================================================
// POST PROCESSING
// ============================================================================
function Effects() {
  return (
    <EffectComposer multisampling={0}>
      <Bloom intensity={0.25} luminanceThreshold={0.75} luminanceSmoothing={0.9} mipmapBlur />
      <Vignette darkness={0.3} offset={0.35} />
    </EffectComposer>
  )
}

// ============================================================================
// FLUID PLANE - WebGL metaball fluid background (fullscreen)
// ============================================================================
function FluidPlane() {
  const matRef = useRef<THREE.ShaderMaterial>(null)
  const { size } = useThree()
  const mouseRef = useRef(new THREE.Vector2(0.5, 0.5))
  
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = e.clientX / window.innerWidth
      mouseRef.current.y = 1 - e.clientY / window.innerHeight
    }
    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])
  
  useFrame((_, delta) => {
    if (!matRef.current) return
    matRef.current.uniforms.uTime.value += delta
    matRef.current.uniforms.uMouse.value.lerp(mouseRef.current, delta * 4)
    matRef.current.uniforms.uResolution.value.set(size.width, size.height)
  })
  
  return (
    <mesh position={[0, 0, -50]}>
      <planeGeometry args={[200, 200]} />
      {/* @ts-expect-error Custom shader */}
      <fluidMaterial 
        ref={matRef} 
        uTime={0} 
        uMouse={new THREE.Vector2(0.5, 0.5)} 
        uResolution={new THREE.Vector2(size.width, size.height)} 
      />
    </mesh>
  )
}

// ============================================================================
// LOADER
// ============================================================================
function Loader({ onComplete }: { onComplete: () => void }) {
  const [count, setCount] = useState(0)
  const [isExiting, setIsExiting] = useState(false)
  const startTimeRef = useRef<number | null>(null)
  const frameRef = useRef<number>(0)

  useEffect(() => {
    const duration = 3000
    
    const animate = (timestamp: number) => {
      if (startTimeRef.current === null) {
        startTimeRef.current = timestamp
      }
      
      const elapsed = timestamp - startTimeRef.current
      const progress = Math.min(elapsed / duration, 1)
      const eased = progress < 0.5 
        ? 2 * progress * progress 
        : 1 - Math.pow(-2 * progress + 2, 2) / 2
      
      setCount(Math.floor(eased * 100))
      
      if (progress < 1) {
        frameRef.current = requestAnimationFrame(animate)
      } else {
        setTimeout(() => setIsExiting(true), 500)
        setTimeout(onComplete, 1800)
      }
    }
    
    frameRef.current = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(frameRef.current)
  }, [onComplete])

  return (
    <motion.div
      className="fixed inset-0 z-[200] overflow-hidden bg-[#f5f2ed]"
      animate={{ opacity: isExiting ? 0 : 1 }}
      transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
    >
      {/* Flowing yellow blobs that follow organic motion */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute h-[70vw] w-[70vw] rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(251,191,36,0.4) 0%, rgba(251,191,36,0.1) 40%, transparent 70%)",
            filter: "blur(60px)",
            top: "-20%",
            left: "-15%",
          }}
          animate={{
            x: [0, 100, 50, 0],
            y: [0, 80, 120, 0],
            scale: [1, 1.2, 0.95, 1],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute h-[60vw] w-[60vw] rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(252,211,77,0.35) 0%, rgba(252,211,77,0.1) 40%, transparent 70%)",
            filter: "blur(50px)",
            bottom: "-15%",
            right: "-10%",
          }}
          animate={{
            x: [0, -80, -40, 0],
            y: [0, -60, -100, 0],
            scale: [1, 0.9, 1.15, 1],
          }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute h-[50vw] w-[50vw] rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(245,158,11,0.3) 0%, rgba(245,158,11,0.08) 40%, transparent 70%)",
            filter: "blur(70px)",
            top: "40%",
            left: "30%",
          }}
          animate={{
            x: [0, 60, -30, 0],
            y: [0, -40, 60, 0],
            scale: [1, 1.1, 0.9, 1],
          }}
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      {/* Number Display */}
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative"
        >
          <span
            className="block font-mono text-[50vw] font-extralight leading-none tabular-nums md:text-[40vw]"
            style={{
              fontVariantNumeric: "tabular-nums",
              color: "#3a3530",
              letterSpacing: "-0.05em",
            }}
          >
            {count.toString().padStart(2, "0")}
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 0.5, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="mt-4 font-mono text-[10px] tracking-[0.5em] text-stone-500"
        >
          LOADING
        </motion.div>
      </div>
    </motion.div>
  )
}

// ============================================================================
// HIGHLIGHT TEXT - Character by character reveal with yellow highlight
// ============================================================================
function HighlightText({ children, delay = 0, className = "" }: { children: string; delay?: number; className?: string }) {
  const chars = children.split("")
  
  return (
    <span className={`inline ${className}`}>
      {chars.map((char, i) => (
        <span key={i} className="relative inline-block overflow-hidden">
          <motion.span
            className="inline-block"
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            transition={{
              delay: delay + i * 0.02,
              duration: 0.4,
              ease: [0.33, 1, 0.68, 1],
            }}
          >
            {char === " " ? "\u00A0" : char}
          </motion.span>
          <motion.span
            className="absolute inset-0 bg-amber-300"
            initial={{ x: "-100%" }}
            animate={{ x: "100%" }}
            transition={{
              delay: delay + i * 0.02,
              duration: 0.5,
              ease: [0.33, 1, 0.68, 1],
            }}
          />
        </span>
      ))}
    </span>
  )
}

// ============================================================================
// TITLE OVERLAY
// ============================================================================
function TitleOverlay() {
  const { scrollY } = useScroll()
  const opacity = useTransform(scrollY, [0, 400], [1, 0])
  const y = useTransform(scrollY, [0, 500], [0, -120])
  const scale = useTransform(scrollY, [0, 400], [1, 1.15])

  const smoothOpacity = useSpring(opacity, { stiffness: 80, damping: 20 })
  const smoothY = useSpring(y, { stiffness: 80, damping: 20 })
  const smoothScale = useSpring(scale, { stiffness: 80, damping: 20 })

  const letters = "JUNK PIZZA".split("")

  return (
    <motion.div 
      className="pointer-events-none fixed inset-0 z-40 flex flex-col items-center justify-center" 
      style={{ opacity: smoothOpacity }}
    >
      <motion.div 
        className="relative flex overflow-hidden" 
        style={{ y: smoothY, scale: smoothScale }}
      >
        {letters.map((letter, i) => (
          <motion.span
            key={i}
            initial={{ y: "130%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{
              delay: 1.8 + i * 0.08,
              duration: 1.2,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="inline-block font-serif text-[28vw] font-light leading-none tracking-tight text-stone-800 md:text-[22vw]"
            style={{
              textShadow: "0 4px 40px rgba(0,0,0,0.08)",
            }}
          >
            {letter}
          </motion.span>
        ))}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2.8, duration: 1 }}
        className="mt-8 font-mono text-[10px] tracking-[0.6em] text-stone-500 md:text-xs"
      >
        薪窯ピッツァ — 茨城
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3.2, duration: 1 }}
        className="mt-6 max-w-md px-6 text-center text-sm leading-relaxed text-stone-600 md:text-base"
      >
        炎と情熱が紡ぐ、至福の一枚。
        <br />
        ナポリの伝統を、茨城で。
      </motion.p>
    </motion.div>
  )
}

// ============================================================================
// CONTENT OVERLAY with highlight text
// ============================================================================
function ContentOverlay() {
  const [activeIndex, setActiveIndex] = useState(-1)

  useEffect(() => {
    const check = () => {
      if (state.activeImage !== activeIndex) {
        setActiveIndex(state.activeImage)
      }
    }
    const interval = setInterval(check, 60)
    return () => clearInterval(interval)
  }, [activeIndex])

  const current = activeIndex >= 0 && activeIndex < IMAGES.length ? IMAGES[activeIndex] : null

  return (
    <div className="pointer-events-none fixed inset-0 z-30">
      {/* Navigation */}
      <nav className="absolute left-0 right-0 top-0 flex items-center justify-between p-6 md:p-10">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3 }}
          className="font-serif text-lg tracking-wide text-stone-700"
        >
          JUNK PIZZA
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3.2 }}
          className="flex gap-8 font-mono text-[9px] tracking-[0.3em] text-stone-500"
        >
          <span className="pointer-events-auto cursor-pointer transition-colors duration-300 hover:text-stone-800">MENU</span>
          <span className="pointer-events-auto cursor-pointer transition-colors duration-300 hover:text-stone-800">RESERVE</span>
          <span className="pointer-events-auto cursor-pointer transition-colors duration-300 hover:text-stone-800">STORY</span>
          <span className="pointer-events-auto cursor-pointer transition-colors duration-300 hover:text-stone-800">ACCESS</span>
        </motion.div>
      </nav>

      {/* Content for active image */}
      <AnimatePresence mode="wait">
        {current && (
          <motion.div
            key={activeIndex}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="absolute bottom-12 left-0 right-0 px-6 md:bottom-16 md:px-12 lg:bottom-20 lg:px-20"
          >
            <div className="mx-auto max-w-5xl rounded-2xl bg-white/70 p-6 backdrop-blur-md md:p-8">
              {/* Number & Subtitle */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1, duration: 0.5 }}
                className="mb-3 flex items-center gap-4"
              >
                <span className="font-mono text-[10px] tracking-[0.4em] text-amber-600">
                  {(activeIndex + 1).toString().padStart(2, "0")}
                </span>
                <span className="h-px w-8 bg-stone-300" />
                <span className="font-mono text-[10px] tracking-[0.3em] text-stone-500">
                  {current.subtitle}
                </span>
              </motion.div>

              {/* Main Title with highlight */}
              <div className="overflow-hidden">
                <motion.h2
                  initial={{ y: "100%" }}
                  animate={{ y: 0 }}
                  transition={{ delay: 0.15, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                  className="font-serif text-4xl font-light tracking-wide text-stone-800 md:text-5xl lg:text-6xl"
                >
                  <HighlightText delay={0.2}>{current.title}</HighlightText>
                </motion.h2>
              </div>

              {/* Japanese Title */}
              <motion.p
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25, duration: 0.5 }}
                className="mt-1 text-lg text-stone-600 md:text-xl"
              >
                <HighlightText delay={0.4}>{current.titleJa}</HighlightText>
              </motion.p>

              {/* Quote */}
              <motion.blockquote
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="mt-5 border-l-2 border-amber-400 pl-4"
              >
                <p className="font-serif text-base italic text-stone-700 md:text-lg">
                  &ldquo;{current.quote}&rdquo;
                </p>
                <cite className="mt-1 block font-mono text-[10px] not-italic tracking-wider text-stone-500">
                  {current.quoteAuthor}
                </cite>
              </motion.blockquote>

              {/* Description with highlight */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.6 }}
                className="mt-5 max-w-xl text-sm leading-relaxed text-stone-700 md:text-base md:leading-loose"
              >
                <HighlightText delay={0.6}>{current.description}</HighlightText>
              </motion.p>

              {/* Story */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.6 }}
                className="mt-4 max-w-xl text-sm leading-relaxed text-stone-600 md:text-base md:leading-loose"
              >
                <HighlightText delay={0.9}>{current.story}</HighlightText>
              </motion.p>

              {/* Details */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7, duration: 0.5 }}
                className="mt-5 flex flex-wrap gap-3"
              >
                {current.details.map((detail, i) => (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.75 + i * 0.06, duration: 0.4 }}
                    className="rounded-full border border-stone-300 bg-white/80 px-3 py-1 font-mono text-[9px] tracking-wider text-stone-600"
                  >
                    {detail}
                  </motion.span>
                ))}
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: activeIndex === -1 ? 1 : 0 }}
        transition={{ duration: 0.4 }}
        className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2"
      >
        <span className="font-mono text-[8px] tracking-[0.5em] text-stone-500">SCROLL</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          className="h-8 w-px bg-gradient-to-b from-stone-500 to-transparent"
        />
      </motion.div>

      {/* Progress indicator */}
      <div className="absolute right-6 top-1/2 hidden -translate-y-1/2 flex-col gap-2 md:flex">
        {IMAGES.map((_, i) => (
          <motion.div
            key={i}
            animate={{
              scale: i === activeIndex ? 1.5 : 1,
              backgroundColor: i === activeIndex ? "rgba(180, 120, 60, 0.9)" : "rgba(120, 113, 108, 0.4)",
            }}
            className="h-1.5 w-1.5 rounded-full"
          />
        ))}
      </div>
    </div>
  )
}

// ============================================================================
// FOOTER - CONTACT US (FULLSCREEN)
// ============================================================================
function Footer() {
  const { scrollYProgress } = useScroll()
  const [showFooter, setShowFooter] = useState(false)

  useEffect(() => {
    const unsubscribe = scrollYProgress.on("change", (v) => {
      setShowFooter(v > 0.88)
    })
    return () => unsubscribe()
  }, [scrollYProgress])

  return (
    <AnimatePresence>
      {showFooter && (
        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-stone-900"
        >
          {/* Sand grain background for footer */}
          <div className="absolute inset-0 opacity-30">
            {[...Array(40)].map((_, i) => (
              <div
                key={i}
                className="sand-particle absolute rounded-full"
                style={{
                  width: Math.random() * 3 + 1 + "px",
                  height: Math.random() * 3 + 1 + "px",
                  left: Math.random() * 100 + "%",
                  top: Math.random() * 100 + "%",
                  background: `rgba(${200 + Math.random() * 55}, ${180 + Math.random() * 55}, ${140 + Math.random() * 55}, ${0.4 + Math.random() * 0.3})`,
                  animationDelay: Math.random() * 5 + "s",
                  animationDuration: 10 + Math.random() * 10 + "s",
                }}
              />
            ))}
          </div>
          
          <div className="relative z-10 w-full px-6 md:px-12 lg:px-20">
            <div className="mx-auto max-w-7xl">
              <div className="grid gap-16 lg:grid-cols-2 lg:gap-12">
                {/* Left side - Big CTA */}
                <div className="flex flex-col justify-center">
                  <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="font-mono text-[10px] tracking-[0.6em] text-amber-400"
                  >
                    RESERVATION
                  </motion.p>
                  
                  <motion.h2
                    initial={{ opacity: 0, y: 60 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 1, ease: [0.16, 1, 0.3, 1] }}
                    className="mt-6 font-serif text-[15vw] font-light leading-[0.85] tracking-tight text-white md:text-[12vw] lg:text-[10vw]"
                  >
                    CONTACT
                    <br />
                    <span className="text-amber-400">US</span>
                  </motion.h2>
                  
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6 }}
                    className="mt-8 max-w-lg text-lg leading-relaxed text-stone-400 md:text-xl"
                  >
                    最高の一枚をご用意して、
                    <br />
                    皆様のお越しをお待ちしております。
                  </motion.p>
                  
                  <motion.button
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 }}
                    whileHover={{ scale: 1.03, backgroundColor: "#fbbf24" }}
                    whileTap={{ scale: 0.97 }}
                    className="pointer-events-auto mt-10 w-fit rounded-full bg-amber-500 px-12 py-5 font-mono text-base tracking-widest text-stone-900 transition-all"
                  >
                    予約はこちら
                  </motion.button>
                </div>

                {/* Right side - Info */}
                <div className="flex flex-col justify-center lg:items-end lg:text-right">
                  <motion.div
                    initial={{ opacity: 0, x: 40 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5, duration: 0.8 }}
                    className="space-y-10"
                  >
                    <div>
                      <p className="font-mono text-[10px] tracking-[0.4em] text-stone-500">ADDRESS</p>
                      <p className="mt-3 text-lg leading-relaxed text-stone-300 md:text-xl">
                        〒XXX-XXXX
                        <br />
                        茨城県XXX市XXX X-XX-X
                        <br />
                        XXXX XF
                      </p>
                    </div>
                    
                    <div>
                      <p className="font-mono text-[10px] tracking-[0.4em] text-stone-500">HOURS</p>
                      <p className="mt-3 text-lg text-stone-300 md:text-xl">
                        Lunch XX:XX - XX:XX
                        <br />
                        Dinner XX:XX - XX:XX
                      </p>
                    </div>
                    
                    <div>
                      <p className="font-mono text-[10px] tracking-[0.4em] text-stone-500">CONTACT</p>
                      <p className="mt-3 text-lg text-stone-300 md:text-xl">
                        Tel: XX-XXXX-XXXX
                        <br />
                        info@xxxxxxxx.jp
                      </p>
                    </div>
                  </motion.div>
                </div>
              </div>

              {/* Bottom bar */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                className="mt-16 flex items-center justify-between border-t border-stone-800 pt-8 lg:mt-20"
              >
                <span className="font-serif text-2xl tracking-wide text-white">JUNK PIZZA</span>
                <span className="font-mono text-[9px] tracking-wider text-stone-600">
                  © 2026 JUNK PIZZA
                </span>
              </motion.div>
            </div>
          </div>
        </motion.footer>
      )}
    </AnimatePresence>
  )
}

// ============================================================================
// CURSOR
// ============================================================================
function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const pos = useRef({ x: 0, y: 0 })
  const ringPos = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      pos.current = { x: e.clientX, y: e.clientY }
      state.target.x = (e.clientX / window.innerWidth) * 2 - 1
      state.target.y = -(e.clientY / window.innerHeight) * 2 + 1
    }

    const animate = () => {
      if (dotRef.current && ringRef.current) {
        dotRef.current.style.transform = `translate(${pos.current.x - 3}px, ${pos.current.y - 3}px)`
        
        ringPos.current.x += (pos.current.x - ringPos.current.x) * 0.12
        ringPos.current.y += (pos.current.y - ringPos.current.y) * 0.12
        ringRef.current.style.transform = `translate(${ringPos.current.x - 16}px, ${ringPos.current.y - 16}px)`
      }
      requestAnimationFrame(animate)
    }

    window.addEventListener("mousemove", onMove)
    animate()
    return () => window.removeEventListener("mousemove", onMove)
  }, [])

  return (
    <>
      <div 
        ref={dotRef} 
        className="pointer-events-none fixed left-0 top-0 z-[1000] hidden h-1.5 w-1.5 rounded-full bg-amber-600 md:block" 
      />
      <div 
        ref={ringRef} 
        className="pointer-events-none fixed left-0 top-0 z-[999] hidden h-8 w-8 rounded-full border border-stone-500 md:block" 
      />
    </>
  )
}

// ============================================================================
// MAIN
// ============================================================================
export default function Page() {
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      state.scroll = window.scrollY / (document.body.scrollHeight - window.innerHeight)
    }

    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const handleComplete = useCallback(() => setLoaded(true), [])

  return (
    <main className="relative bg-[#f5f2ed]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <section className="sr-only">
        <h1>JUNK PIZZA | 茨城の薪窯ピッツァレストラン</h1>
        <p>
          JUNK PIZZAは、ナポリの伝統を受け継ぐ薪窯ピッツァを茨城で楽しめるレストランです。
          季節の食材と職人の技で、一枚ごとの物語を届けます。
        </p>
        <p>
          マルゲリータ、ディアボラ、クワトロフォルマッジを中心に、ピッツァ職人、薪窯、
          空間演出まで含めた体験を紹介しています。
        </p>
      </section>

      <AnimatePresence mode="wait">
        {!loaded && <Loader onComplete={handleComplete} />}
      </AnimatePresence>

          {loaded && (
        <>
          <Cursor />

          {/* WebGL Canvas */}
          <div className="fixed inset-0 z-10">
            <Canvas
              camera={{ position: [0, 0, 12], fov: 50 }}
              gl={{
                antialias: true,
                alpha: false,
                powerPreference: "high-performance",
              }}
              dpr={[1, 1.5]}
            >
              <color attach="background" args={["#f5f2ed"]} />
              <ambientLight intensity={0.6} />
              <pointLight position={[5, 5, 10]} intensity={0.3} color="#ffcc88" />

              <Suspense fallback={null}>
                <FluidPlane />
                <Scene />
                <Effects />
              </Suspense>
            </Canvas>
          </div>

          <TitleOverlay />
          <ContentOverlay />
          <Footer />

          {/* Scroll height */}
          <div className="relative z-0 h-[900vh]" />
        </>
      )}
    </main>
  )
}
