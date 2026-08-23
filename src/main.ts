// SPDX-License-Identifier: MIT
// Main entry point for Three.js NetherCore ARPG Presentation Shell.

import * as THREE from "three";
import { ARPGControls } from "./controls/arpg_controls";
import { PlayerPresentation } from "./player_presentation";
import { EnemyPresentation } from "./enemy_presentation";

class NetherCoreApp {
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private renderer: THREE.WebGLRenderer;
  private controls: ARPGControls;
  private player: PlayerPresentation;
  private lastTime = 0;

  constructor() {
    const canvas = document.getElementById("app-canvas") as HTMLCanvasElement;
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x0a090e);
    this.scene.fog = new THREE.FogExp2(0x0a090e, 0.035);

    // Classic ARPG camera
    const aspect = window.innerWidth / window.innerHeight;
    this.camera = new THREE.PerspectiveCamera(45, aspect, 0.1, 100);
    this.camera.position.set(0, 14, 11);
    this.camera.lookAt(0, 0, 0);

    // Renderer
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    // Atmospheric lighting
    const ambientLight = new THREE.AmbientLight(0x2e1065, 0.8);
    this.scene.add(ambientLight);

    const fireLight = new THREE.PointLight(0xf97316, 2.5, 25);
    fireLight.position.set(0, 4, 0);
    fireLight.castShadow = true;
    this.scene.add(fireLight);

    const dirLight = new THREE.DirectionalLight(0x7c3aed, 0.6);
    dirLight.position.set(10, 20, 15);
    this.scene.add(dirLight);

    // Dungeon floor
    const floorGeo = new THREE.PlaneGeometry(60, 60);
    const floorMat = new THREE.MeshStandardMaterial({ color: 0x18181b, roughness: 0.9, metalness: 0.2 });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    this.scene.add(floor);

    const grid = new THREE.GridHelper(50, 25, 0x581c87, 0x27272a);
    grid.position.y = 0.01;
    this.scene.add(grid);

    // Entities
    this.player = new PlayerPresentation();
    this.scene.add(this.player.mesh);

    const enemy1 = new EnemyPresentation("mob_01", "Tormented Ghoul", new THREE.Vector3(4, 0, -3));
    this.scene.add(enemy1.mesh);

    const enemy2 = new EnemyPresentation("mob_02", "Nether Spawn", new THREE.Vector3(-5, 0, -5));
    this.scene.add(enemy2.mesh);

    // Controls
    this.controls = new ARPGControls();

    // Event listeners
    window.addEventListener("resize", () => this.onWindowResize());
    
    canvas.addEventListener("pointerdown", (e) => {
      if (e.button === 0) {
        this.controls.isHoldingMove = true;
        const hit = this.controls.updateCursorRay(e.clientX, e.clientY, this.camera, canvas);
        if (hit) this.controls.targetDestination = hit;
      }
    });

    window.addEventListener("pointermove", (e) => {
      const hit = this.controls.updateCursorRay(e.clientX, e.clientY, this.camera, canvas);
      if (this.controls.isHoldingMove && hit) {
        this.controls.targetDestination = hit;
      }
    });

    window.addEventListener("pointerup", () => {
      this.controls.isHoldingMove = false;
    });

    window.addEventListener("keydown", (e) => {
      const matched = this.controls.skills.find(s => s.key === e.code || s.slot.toString() === e.key);
      if (matched) {
        console.log(`[NetherCore Intent] Trigger skill: ${matched.name} (Slot ${matched.slot})`);
        this.triggerSkillEffect(matched.slot);
      }
    });

    console.log("UltOd Three.js NetherCore ARPG Presentation Shell Initialized.");
    requestAnimationFrame((t) => this.renderLoop(t));
  }

  private triggerSkillEffect(slot: number): void {
    const slotEl = document.getElementById(`slot-${slot}`);
    if (slotEl) {
      slotEl.classList.add("active");
      setTimeout(() => slotEl.classList.remove("active"), 200);
    }
  }

  private onWindowResize(): void {
    this.camera.aspect = window.innerWidth / window.innerHeight;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(window.innerWidth, window.innerHeight);
  }

  private renderLoop(time: number): void {
    const delta = this.lastTime ? Math.min((time - this.lastTime) / 1000, 0.1) : 0.016;
    this.lastTime = time;

    if (this.controls.targetDestination) {
      const { nextPos, yaw } = this.controls.computeLocomotion(
        this.player.getPosition(),
        this.controls.targetDestination,
        delta
      );
      this.player.setTransform(nextPos, yaw);

      const targetCamPos = nextPos.clone().add(new THREE.Vector3(0, 14, 11));
      this.camera.position.lerp(targetCamPos, 0.1);
      this.camera.lookAt(nextPos.x, nextPos.y + 0.9, nextPos.z);
    }

    this.renderer.render(this.scene, this.camera);
    requestAnimationFrame((t) => this.renderLoop(t));
  }
}

new NetherCoreApp();
