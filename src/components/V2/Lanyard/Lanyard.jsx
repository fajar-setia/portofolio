import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, extend, useFrame } from "@react-three/fiber";
import { Environment, Lightformer, useGLTF, useTexture } from "@react-three/drei";
import {
  BallCollider,
  CuboidCollider,
  Physics,
  RigidBody,
  useRopeJoint,
  useSphericalJoint,
} from "@react-three/rapier";
import { MeshLineGeometry, MeshLineMaterial } from "meshline";
import * as THREE from "three";

import cardModel from "./card.glb";
import strapTexture from "./lanyard.png";
import "./Lanyard.css";

extend({ MeshLineGeometry, MeshLineMaterial });

const BLANK_PIXEL =
  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==";
const FRONT_UV_RECT = { x: 0, y: 0, w: 0.5, h: 0.755 };
const BACK_UV_RECT = { x: 0.5, y: 0, w: 0.5, h: 0.757 };

export default function Lanyard({
  position = [0, 0, 11],
  gravityStrength = 34,
  fov = 22,
  frontImage,
  backImage,
  strapColor = "#A6171B",
  strapWidth = { mobile: 0.72, desktop: 1 },
}) {
  const [isMobile, setIsMobile] = useState(
    () => typeof window !== "undefined" && window.innerWidth < 768,
  );

  useEffect(() => {
    const media = window.matchMedia("(max-width: 767px)");
    const handleChange = () => setIsMobile(media.matches);
    handleChange();
    media.addEventListener("change", handleChange);
    return () => media.removeEventListener("change", handleChange);
  }, []);

  const lineWidth =
    typeof strapWidth === "number"
      ? strapWidth
      : isMobile
        ? strapWidth.mobile
        : strapWidth.desktop;

  return (
    <div className="lanyard-wrapper" aria-label="Interactive profile lanyard">
      <Canvas
        camera={{ position, fov }}
        dpr={[1, isMobile ? 1.5 : 2]}
        gl={{ alpha: true, antialias: !isMobile }}
        onCreated={({ gl }) => gl.setClearColor(new THREE.Color(0xffffff), 0)}
      >
        <ambientLight intensity={Math.PI} />
        <Physics gravity={[0, -gravityStrength, 0]} timeStep={isMobile ? 1 / 30 : 1 / 60}>
          <Band
            isMobile={isMobile}
            frontImage={frontImage}
            backImage={backImage}
            strapColor={strapColor}
            strapWidth={lineWidth}
          />
        </Physics>
        <Environment blur={0.75}>
          <Lightformer intensity={2} color="white" position={[0, -1, 5]} rotation={[0, 0, Math.PI / 3]} scale={[100, 0.1, 1]} />
          <Lightformer intensity={3} color="white" position={[-1, -1, 1]} rotation={[0, 0, Math.PI / 3]} scale={[100, 0.1, 1]} />
          <Lightformer intensity={3} color="white" position={[1, 1, 1]} rotation={[0, 0, Math.PI / 3]} scale={[100, 0.1, 1]} />
          <Lightformer intensity={10} color="white" position={[-10, 0, 14]} rotation={[0, Math.PI / 2, Math.PI / 3]} scale={[100, 10, 1]} />
        </Environment>
      </Canvas>
    </div>
  );
}

function Band({
  maxSpeed = 50,
  minSpeed = 0,
  isMobile,
  frontImage,
  backImage,
  strapColor,
  strapWidth,
}) {
  const band = useRef();
  const fixed = useRef();
  const j1 = useRef();
  const j2 = useRef();
  const j3 = useRef();
  const card = useRef();
  const dragPoint = useMemo(() => new THREE.Vector3(), []);
  const pointerPoint = useMemo(() => new THREE.Vector3(), []);
  const direction = useMemo(() => new THREE.Vector3(), []);
  const angularVelocity = useMemo(() => new THREE.Vector3(), []);
  const cardRotation = useMemo(() => new THREE.Vector3(), []);
  const cardAnchor = useMemo(() => new THREE.Vector3(), []);
  const cardQuaternion = useMemo(() => new THREE.Quaternion(), []);
  const segmentProps = {
    type: "dynamic",
    canSleep: true,
    colliders: false,
    angularDamping: 4,
    linearDamping: 4,
  };
  const { nodes, materials } = useGLTF(cardModel);
  const sourceStrapTexture = useTexture(strapTexture);
  const frontTexture = useTexture(frontImage || BLANK_PIXEL);
  const backTexture = useTexture(backImage || BLANK_PIXEL);

  const texture = useMemo(() => {
    const image = sourceStrapTexture.image;
    if (!image) return sourceStrapTexture;
    const baseColor = new THREE.Color(strapColor);

    const canvas = document.createElement("canvas");
    canvas.width = image.width;
    canvas.height = image.height;
    const context = canvas.getContext("2d", { willReadFrequently: true });
    if (!context) return sourceStrapTexture;

    context.drawImage(image, 0, 0);
    const pixels = context.getImageData(0, 0, canvas.width, canvas.height);
    for (let index = 0; index < pixels.data.length; index += 4) {
      const isLogo = pixels.data[index] > 150;
      pixels.data[index] = isLogo ? 30 : Math.round(baseColor.r * 255);
      pixels.data[index + 1] = isLogo ? 181 : Math.round(baseColor.g * 255);
      pixels.data[index + 2] = isLogo ? 255 : Math.round(baseColor.b * 255);
      pixels.data[index + 3] = 255;
    }
    context.putImageData(pixels, 0, 0);

    const coloredTexture = new THREE.CanvasTexture(canvas);
    coloredTexture.colorSpace = THREE.SRGBColorSpace;
    coloredTexture.needsUpdate = true;
    return coloredTexture;
  }, [sourceStrapTexture, strapColor]);

  const cardMap = useMemo(() => {
    const baseMap = materials.base.map;
    if (!frontImage && !backImage) return baseMap;

    const { width, height } = baseMap.image;
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const context = canvas.getContext("2d");
    if (!context) return baseMap;
    context.drawImage(baseMap.image, 0, 0, width, height);

    const drawCover = (image, rect) => {
      const imgW = image.naturalWidth || image.width || 1;
      const imgH = image.naturalHeight || image.height || 1;
      const x = rect.x * width;
      const y = rect.y * height;
      const targetWidth = rect.w * width;
      const targetHeight = rect.h * height;
      const scale = Math.max(targetWidth / imgW, targetHeight / imgH);
      const drawWidth = imgW * scale;
      const drawHeight = imgH * scale;
      context.save();
      context.beginPath();
      context.rect(x, y, targetWidth, targetHeight);
      context.clip();
      context.drawImage(
        image,
        x + (targetWidth - drawWidth) / 2,
        y + (targetHeight - drawHeight) / 2,
        drawWidth,
        drawHeight,
      );
      context.restore();
    };

    if (frontImage && frontTexture.image) drawCover(frontTexture.image, FRONT_UV_RECT);
    if (backImage && backTexture.image) drawCover(backTexture.image, BACK_UV_RECT);

    const composite = new THREE.CanvasTexture(canvas);
    composite.colorSpace = THREE.SRGBColorSpace;
    composite.flipY = baseMap.flipY;
    composite.anisotropy = 16;
    composite.needsUpdate = true;
    return composite;
  }, [frontImage, backImage, frontTexture, backTexture, materials.base.map]);

  const [curve] = useState(
    () => new THREE.CatmullRomCurve3([
      new THREE.Vector3(),
      new THREE.Vector3(),
      new THREE.Vector3(),
      new THREE.Vector3(),
    ]),
  );
  const [dragged, setDragged] = useState(false);
  const [hovered, setHovered] = useState(false);

  useRopeJoint(fixed, j1, [[0, 0, 0], [0, 0, 0], 0.4875]);
  useRopeJoint(j1, j2, [[0, 0, 0], [0, 0, 0], 0.4875]);
  useRopeJoint(j2, j3, [[0, 0, 0], [0, 0, 0], 0.4875]);
  useSphericalJoint(j3, card, [[0, 0, 0], [0, 1.5, 0]]);

  useEffect(() => {
    if (!hovered) return undefined;
    document.body.style.cursor = dragged ? "grabbing" : "grab";
    return () => {
      document.body.style.cursor = "auto";
    };
  }, [hovered, dragged]);

  useFrame((state, delta) => {
    if (dragged && card.current) {
      pointerPoint.set(state.pointer.x, state.pointer.y, 0.5).unproject(state.camera);
      direction.copy(pointerPoint).sub(state.camera.position).normalize();
      pointerPoint.add(direction.multiplyScalar(state.camera.position.length()));
      [card, j1, j2, j3, fixed].forEach((ref) => ref.current?.wakeUp());
      card.current.setNextKinematicTranslation({
        x: pointerPoint.x - dragged.x,
        y: pointerPoint.y - dragged.y,
        z: pointerPoint.z - dragged.z,
      });
    }

    if (!fixed.current || !card.current || !band.current) return;

    [j1, j2].forEach((ref) => {
      if (!ref.current.lerped) {
        ref.current.lerped = new THREE.Vector3().copy(ref.current.translation());
      }
      const distance = Math.max(
        0.1,
        Math.min(1, ref.current.lerped.distanceTo(ref.current.translation())),
      );
      ref.current.lerped.lerp(
        ref.current.translation(),
        delta * (minSpeed + distance * (maxSpeed - minSpeed)),
      );
    });

    const rotation = card.current.rotation();
    const translation = card.current.translation();
    cardQuaternion.set(rotation.x, rotation.y, rotation.z, rotation.w);
    cardAnchor.set(0, 1.5, 0).applyQuaternion(cardQuaternion);
    cardAnchor.add(new THREE.Vector3(translation.x, translation.y, translation.z));

    // Use the card's real clip anchor as the first curve point. The strap stays
    // visually connected even during fast rotations and pointer dragging.
    curve.points[0].copy(cardAnchor);
    curve.points[1].copy(j2.current.lerped);
    curve.points[2].copy(j1.current.lerped);
    curve.points[3].copy(fixed.current.translation());
    band.current.geometry.setPoints(curve.getPoints(isMobile ? 16 : 32));

    angularVelocity.copy(card.current.angvel());
    cardRotation.copy(rotation);
    card.current.setAngvel({
      x: angularVelocity.x,
      y: angularVelocity.y - cardRotation.y * 0.25,
      z: angularVelocity.z,
    });
  });

  curve.curveType = "chordal";
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;

  return (
    <>
      <group position={[0, 2.75, 0]}>
        <RigidBody ref={fixed} {...segmentProps} type="fixed" />
        <RigidBody position={[0.4875, 0, 0]} ref={j1} {...segmentProps}>
          <BallCollider args={[0.1]} />
        </RigidBody>
        <RigidBody position={[0.975, 0, 0]} ref={j2} {...segmentProps}>
          <BallCollider args={[0.1]} />
        </RigidBody>
        <RigidBody position={[1.4625, 0, 0]} ref={j3} {...segmentProps}>
          <BallCollider args={[0.1]} />
        </RigidBody>
        <RigidBody
          position={[1.4625, -0.15, 0]}
          ref={card}
          {...segmentProps}
          type={dragged ? "kinematicPosition" : "dynamic"}
        >
          <CuboidCollider args={[0.8, 1.125, 0.01]} />
          <group
            scale={2.25}
            position={[0, -1.2, -0.05]}
            onPointerOver={() => setHovered(true)}
            onPointerOut={() => setHovered(false)}
            onPointerUp={(event) => {
              event.target.releasePointerCapture(event.pointerId);
              setDragged(false);
            }}
            onPointerDown={(event) => {
              event.target.setPointerCapture(event.pointerId);
              dragPoint.copy(event.point).sub(card.current.translation());
              setDragged(dragPoint.clone());
            }}
          >
            <mesh geometry={nodes.card.geometry}>
              <meshPhysicalMaterial
                map={cardMap}
                map-anisotropy={16}
                clearcoat={isMobile ? 0 : 1}
                clearcoatRoughness={0.15}
                roughness={0.82}
                metalness={0.35}
              />
            </mesh>
            <mesh geometry={nodes.clip.geometry} material={materials.metal} material-roughness={0.3} />
            <mesh geometry={nodes.clamp.geometry} material={materials.metal} />
          </group>
        </RigidBody>
      </group>
      <mesh ref={band}>
        <meshLineGeometry />
        <meshLineMaterial
          color="white"
          depthTest={false}
          resolution={isMobile ? [1000, 2000] : [1000, 1000]}
          useMap
          map={texture}
          repeat={[-14, 1]}
          lineWidth={strapWidth}
        />
      </mesh>
    </>
  );
}

useGLTF.preload(cardModel);
useTexture.preload(strapTexture);
