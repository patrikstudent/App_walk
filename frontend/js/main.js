





// import
import * as THREE from '../libs/three.module.js';
import { FBXLoader } from '../libs/FBXLoader.js';

// textures
const textureLoader = new THREE.TextureLoader();
const soccerTexture = textureLoader.load('textures/texture.png');     // for soccer model
const tractorTexture = textureLoader.load('textures/tractor.png');    // for tractor model


// Variables
let loadedModel = null;

// Get canvas
const canvas = document.getElementById('three-canvas');
const width = canvas.clientWidth;
const height = canvas.clientHeight;

// Renderer
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setSize(width, height, false);
renderer.shadowMap.enabled = true;

// Camera
const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
camera.position.set(0, 2, 5);
camera.lookAt(0, 0, 0);
camera.updateProjectionMatrix();

// Scene
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x222222);

// Lights
const ambient = new THREE.AmbientLight(0xffffff, 1);
scene.add(ambient);

const directional = new THREE.DirectionalLight(0xffffff, 1.5);
directional.position.set(5, 10, 7.5);
directional.castShadow = true;
directional.shadow.camera.left = -10;
directional.shadow.camera.right = 10;
directional.shadow.camera.top = 10;
directional.shadow.camera.bottom = -10;
directional.shadow.mapSize.width = 2048;
directional.shadow.mapSize.height = 2048;
scene.add(directional);

// Axes
const axesHelper = new THREE.AxesHelper(5);
scene.add(axesHelper);

// Load FBX model
let soccerModel = null;
let tractorModel = null;

function loadModel(path, texture, callback) {
    const loader = new FBXLoader();
    loader.load(path, object => {
        object.traverse(child => {
            if (child.isMesh) {
                child.material = new THREE.MeshStandardMaterial({
                    map: texture,
                    metalness: 0.8,
                    roughness: 0.2
                });
                child.castShadow = true;
                child.receiveShadow = true;
            }
        });

        // Center and scale
        const box = new THREE.Box3().setFromObject(object);
        const center = box.getCenter(new THREE.Vector3());
        object.position.sub(center);
        const size = box.getSize(new THREE.Vector3());
        const maxDim = Math.max(size.x, size.y, size.z);
        const scaleFactor = 2 / maxDim;
        object.scale.setScalar(scaleFactor);
        object.position.y += size.y * scaleFactor / 2;

        object.visible = false;
        scene.add(object);

        if (callback) callback(object);
    });
}



// Load both models with their textures
loadModel('models/test_three.fbx', soccerTexture, obj => soccerModel = obj);
loadModel('models/model2.fbx', tractorTexture, obj => tractorModel = obj);



// Wait for DOM to load
document.addEventListener("DOMContentLoaded", () => {
    const sendBtn = document.getElementById("sendImageBtn");
    const imageInput = document.getElementById("imageInput");

    sendBtn.addEventListener("click", () => {
        const file = imageInput.files[0];
        if (!file) {
            alert("Please select an image first");
            return;
        }

        const formData = new FormData();
        formData.append("image", file);

        fetch("http://127.0.0.1:5000/check-object", {
            method: "POST",
            body: formData
        })
        .then(res => res.json())
        .then(data => {
            console.log("Backend result:", data);
            
            if (data.passed) {
                if (data.object === "soccer_ball" && soccerModel) {
                    soccerModel.visible = true;
                } else if (data.object === "tractor" && tractorModel) {
                    tractorModel.visible = true;
                }
            }
            
        })
        .catch(err => console.error("Error sending image:", err));
    });
});




// Animation loop
function animate() {
    requestAnimationFrame(animate);

    if (soccerModel) soccerModel.rotation.y += 0.01;
    if (tractorModel) tractorModel.rotation.y += 0.02;


    renderer.render(scene, camera);
}
animate();



