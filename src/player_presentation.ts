// SPDX-License-Identifier: MIT
// Hero player presentation entity in NetherCore ARPG scene graph.

import * as THREE from "three";

export class PlayerPresentation {
  public mesh: THREE.Group;
  private bodyMesh: THREE.Mesh;
  private weaponMesh: THREE.Mesh;
  private telegraphRing: THREE.Mesh;

  constructor() {
    this.mesh = new THREE.Group();

    // Dark armored hero mesh
    const bodyGeo = new THREE.CylinderGeometry(0.35, 0.45, 1.8, 16);
    const bodyMat = new THREE.MeshStandardMaterial({ color: 0xc2410c, roughness: 0.3, metalness: 0.8 });
    this.bodyMesh = new THREE.Mesh(bodyGeo, bodyMat);
    this.bodyMesh.position.y = 0.9;
    this.bodyMesh.castShadow = true;
    this.mesh.add(this.bodyMesh);

    // Glowing Nether Greatsword
    const swordGeo = new THREE.BoxGeometry(0.1, 1.4, 0.2);
    const swordMat = new THREE.MeshStandardMaterial({ color: 0xffedd5, emissive: 0xea580c, emissiveIntensity: 0.8 });
    this.weaponMesh = new THREE.Mesh(swordGeo, swordMat);
    this.weaponMesh.position.set(0.45, 1.1, 0.2);
    this.weaponMesh.rotation.x = Math.PI / 6;
    this.weaponMesh.castShadow = true;
    this.mesh.add(this.weaponMesh);

    // Ability range indicator
    const ringGeo = new THREE.RingGeometry(2.3, 2.5, 32);
    const ringMat = new THREE.MeshBasicMaterial({ color: 0xf97316, side: THREE.DoubleSide, transparent: true, opacity: 0.35 });
    this.telegraphRing = new THREE.Mesh(ringGeo, ringMat);
    this.telegraphRing.rotation.x = -Math.PI / 2;
    this.telegraphRing.position.y = 0.02;
    this.mesh.add(this.telegraphRing);
  }

  public setTransform(pos: THREE.Vector3, yaw: number): void {
    this.mesh.position.copy(pos);
    this.mesh.rotation.y = yaw;
  }

  public getPosition(): THREE.Vector3 {
    return this.mesh.position;
  }
}
