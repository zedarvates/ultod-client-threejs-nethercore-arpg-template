// SPDX-License-Identifier: MIT
// Monster / NPC presentation entity with highlight selection.

import * as THREE from "three";

export class EnemyPresentation {
  public mesh: THREE.Group;
  private selectionCircle: THREE.Mesh;

  constructor(id: string, name: string, position: THREE.Vector3) {
    this.mesh = new THREE.Group();
    this.mesh.position.copy(position);

    // Demonic mob proxy
    const geo = new THREE.BoxGeometry(0.9, 1.7, 0.9);
    const mat = new THREE.MeshStandardMaterial({ color: 0x450a0a, roughness: 0.6, metalness: 0.3 });
    const mob = new THREE.Mesh(geo, mat);
    mob.position.y = 0.85;
    mob.castShadow = true;
    this.mesh.add(mob);

    // Red highlight targeting circle
    const ringGeo = new THREE.RingGeometry(0.9, 1.05, 32);
    const ringMat = new THREE.MeshBasicMaterial({ color: 0xdc2626, side: THREE.DoubleSide, transparent: true, opacity: 0.7 });
    this.selectionCircle = new THREE.Mesh(ringGeo, ringMat);
    this.selectionCircle.rotation.x = -Math.PI / 2;
    this.selectionCircle.position.y = 0.02;
    this.mesh.add(this.selectionCircle);

    // Health bar sprite placeholder
    const canvas = document.createElement("canvas");
    canvas.width = 128;
    canvas.height = 32;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.fillStyle = "#7f1d1d";
      ctx.fillRect(0, 8, 128, 16);
      ctx.fillStyle = "#ef4444";
      ctx.fillRect(0, 8, 90, 16);
    }
    const texture = new THREE.CanvasTexture(canvas);
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: texture }));
    sprite.position.y = 2.2;
    sprite.scale.set(1.5, 0.4, 1);
    this.mesh.add(sprite);
  }
}
