'use strict';

function runDemo(canvasId) {
    var canvas = document.getElementById(canvasId);
    var engine = new BABYLON.Engine(canvas, true);

    // Création de la scène
    var scene = new BABYLON.Scene(engine);
    scene.gravity = new BABYLON.Vector3(0, -9.81, 0);
    scene.collisionsEnabled = true;

    // Ajout d'une caméra et de son contrôleur
    var camera = new BABYLON.FreeCamera("MainCamera", new BABYLON.Vector3(-7.5, 3.5, -38), scene);
    camera.rotation.y = 0.3; // Légère rotation vers la droite pour mieux voir le cube
    camera.applyGravity = true;
    camera.checkCollisions = true;

    camera.speed = 0.25;
    camera.angularSensibility = 1000;

    camera.keysUp = [38, 90]; // Flèche Haut ou Touche Z
    camera.keysDown = [40, 83]; // Flèche Bas ou Touche S
    camera.keysLeft = [37, 81]; // Flèche Gauche ou Touche Q
    camera.keysRight = [39, 68]; // Flèche Droite ou Touche D
    camera.attachControl(canvas, true);

    /* Ajout de lumières
    var light = new BABYLON.PointLight("DirLight", new BABYLON.Vector3(0, 10, 0), scene);
    light.diffuse = new BABYLON.Color3(1, 1, 1);
    light.specular = new BABYLON.Color3(0.6, 0.6, 0.6);
    light.intensity = 1.0; */

    var hemiLight = new BABYLON.HemisphericLight("HemiLight", new BABYLON.Vector3(0, 1, 0), scene);
    hemiLight.intensity = 0.8;
    hemiLight.groundColor = new BABYLON.Color3(0.1, 0.1, 0.1);

    // Skybox avec teinte cyan
    var skyMaterial = new BABYLON.SkyMaterial("skyMat", scene);
    skyMaterial.backFaceCulling = false;
    skyMaterial.rayleigh = 5;
    skyMaterial.turbidity = 2;
    skyMaterial.luminance = 0.9;
    skyMaterial.inclination = 0.3;
    skyMaterial.azimuth = 0.25;

    var skybox = BABYLON.MeshBuilder.CreateBox("skyBox", { size: 1000 }, scene);
    skybox.material = skyMaterial;

    // Création du sol
    var ground = BABYLON.Mesh.CreatePlane("ground", 100, scene);
    ground.rotation.x = Math.PI / 2;
    ground.material = new BABYLON.StandardMaterial("gMaterial", scene);
    ground.material.diffuseTexture = new BABYLON.Texture("images/groundBitCoin2.png", scene);
    ground.checkCollisions = true;

    // Ajout de cubes sur le ground
    var positions = [

        { x: 0, y: 1.5, z: 0, url: "https://scaphydata.com", image: "images/merEtCoquelicotGranville.jpeg" },
        { x: 1.5, z: 1.5, url: "https://scaphydata.com", image: "images/imagesEstampes1.png" },
        { x: 1.5, z: -1.5, url: "https://scaphydata.com", image: "images/imagesEstampes2.png" },
        { x: -1.5, z: 1.5, url: "https://scaphydata.com", image: "images/imagesEstampes3..png" },
        { x: -1.5, z: -1.5, url: "https://scaphydata.com", image: "images/imagesEstampes4.png" },
        { x: 1.5, y: 3, z: 1.5, url: "https://scaphydata.com", image: "images/dior1.jpeg" },
        { x: 1.5, y: 3, z: -1.5, url: "https://scaphydata.com", image: "images/dior2.jpeg" },
        { x: -1.5, y: 3, z: 1.5, url: "https://scaphydata.com", image: "images/dior3.jpeg" },
        { x: -1.5, y: 3, z: -1.5, url: "https://scaphydata.com", image: "images/dior4.jpeg" },
        { x: 0, y: 4.5, z: 0, url: "https://scaphydata.com", image: "images/dior5.jpeg" },
        { x: 0, y: 6, z: 0, url: "https://scaphydata.com", image: "images/alleeFleurieDior.jpeg" },
        { x: 0, y: 7.5, z: 0, url: "https://scaphydata.com/", image: "images/Logo_ScaphyData_2025.png" },

        { x: -3, z: 15, url: "https://scaphydata.com", image: "images/disquescolores.jpeg" },
        { x: -3, z: 15, url: "https://scaphydata.com", image: "images/kitcomplet.jpeg" },
        { x: -4.5, y: 1.5, z: 15, url: "https://scaphydata.com", image: "images/appareillage2.jpg"},
        { x: -4.5, y: 0, z: 15, url: "https://scaphydata.com", image: "images/appareillage1.jpeg"},
        { x: -6, y: 1.5, z: 15, url: "https://scaphydata.com", image: "images/promo7.jpeg"},
        { x: -6, z: 15, url: "https://scaphydata.com", image: "images/promo6.jpeg" },
        { x: -7.5, y: 1.5, z: 15, url: "https://scaphydata.com", image: "images/promo5.jpeg" },
        { x: -7.5, y: 0, z: 15, url: "https://scaphydata.com", image: "images/promo2.jpg" },
        { x: -9, y: 1.5, z: 15, url: "https://scaphydata.com", image: "images/promo3.jpg" },
        { x: -9, y: 0, z: 15, url: "https://scaphydata.com", image: "images/promo4.jpg" },
        { x: -10.5, y: 1.5, z: 15, url: "https://scaphydata.com", image: "images/marteau2.jpg" },
        { x: -10.5, y: 0, z: 15, url: "https://scaphydata.com", image: "images/marteau1.jpg" },
        { x: -12, y: 1.5, z: 15, url: "https://scaphydata.com", image: "images/massues1.jpg" },
        { x: -12, y: 0, z: 15, url: "https://scaphydata.com", image: "images/massue2.jpg" },
        { x: -13.5, y: 1.5, z: 15, url: "https://scaphydata.com", image: "images/balls2.jpg" },
        { x: -13.5, y: 0, z: 15, url: "https://scaphydata.com", image: "images/medecineballs1.jpg" },


        { x: 3, y: 1.5, z: 15, url: "https://scaphydata.com", image: "images/spaceship7.jpeg" },
        { x: 3, z: 15, url: "https://scaphydata.com", image: "images/spaceship6.jpeg" },
        { x: 4.5, y: 1.5, z: 15, url: "https://scaphydata.com", image: "images/spaceShip3.webp" },
        { x: 4.5, y: 0, z: 15, url: "https://scaphydata.com", image: "images/spaceShip2.jpg"},
        { x: 6, y: 1.5, z: 15, url: "https://scaphydata.com", image: "images/spaceShip1.PNG"},
        { x: 6, z: 15, url: "https://scaphydata.com", image: "images/spaceShip3.PNG" },
        { x: 7.5, y: 1.5, z: 15, url: "https://scaphydata.com", image: "images/shiftDarkSide.jpg" },
        { x: 7.5, y: 0, z: 15, url: "https://scaphydata.com", image: "images/logoRentASpaceShift3.jpg" },
        { x: 9, y: 1.5, z: 15, url: "https://scaphydata.com", image: "images/foconMilenium.jpg" },
        { x: 9, y: 0, z: 15, url: "https://scaphydata.com", image: "images/darkVadorBattle.jpg" },
        { x: 10.5, y: 1.5, z: 15, url: "https://scaphydata.com", image: "images/croiseurImperial.jpg" },
        { x: 10.5, y: 0, z: 15, url: "https://scaphydata.com", image: "images/bonbardierRebel.jpg" },
        { x: 12, y: 0, z: 15, url: "https://scaphydata.com", image: "images/logoFooterRentaASpaceship.webp" },


        { x: 12, y: 0, z: -5.5, url: "https://scaphydata.com", image: "images/ferrari8.jpg" },
        { x: 12, y: 1.5, z: -4, url: "https://scaphydata.com", image: "images/ferrari7.webp" },
        { x: 12, y: 0, z: -2.5, url: "https://scaphydata.com", image: "images/ferrari6.webp" },
        { x: 12, y: 1.5, z: -1, url: "https://scaphydata.com", image: "images/ferrari5.jpg" },
        { x: 12, y: 0, z: 0.5, url: "https://scaphydata.com", image: "images/ferrari3.webp" },
        { x: 12, y: 1.5, z: 2, url: "https://scaphydata.com", image: "images/ferrari2.webp" },
        { x: 12, y: 0, z: 3.5, url: "https://scaphydata.com", image: "images/ferrari1.webp" },


        { x: 20, y: 0, z: -5.5, url: "https://scaphydata.com", image: "images/Jet1.PNG" },
        { x: 20, y: 1.5, z: -4, url: "https://scaphydata.com", image: "images/Jet2.PNG" },
        { x: 20, y: 0, z: -2.5, url: "https://scaphydata.com", image: "images/Jet3.PNG" },
        { x: 20, y: 1.5, z: -1, url: "https://scaphydata.com", image: "images/Jet4.jpg" },
        { x: 20, y: 0, z: 0.5, url: "https://scaphydata.com", image: "images/Jet5.jpg" },
        { x: 20, y: 1.5, z: 2, url: "https://scaphydata.com", image: "images/Jet6.jpg" },
        { x: 20, y: 0, z: 3.5, url: "https://scaphydata.com", image: "images/Jet7.jpg" },
        { x: 20, y: 1.5, z: -7, url: "https://scaphydata.com", image: "images/Jet8.jpg" },
        { x: 20, y: 0, z: -8.5, url: "https://scaphydata.com", image: "images/Jet9.jpg" },


        { x: -17, y: 0, z: -5.5, url: "https://scaphydata.com", image: "images/arbre2.jpg" },
        { x: -17, y: 1.5, z: -4, url: "https://scaphydata.com", image: "images/arbre3.jpg" },
        { x: -17, y: 0, z: -2.5, url: "https://scaphydata.com", image: "images/arbre4.jpg" },
        { x: -17, y: 1.5, z: -1, url: "https://scaphydata.com", image: "images/arbre5.jpg" },
        { x: -17, y: 0, z: 0.5, url: "https://scaphydata.com", image: "images/arbre6.jpg" },
        { x: -17, y: 1.5, z: 2, url: "https://scaphydata.com", image: "images/arbre7.jpg" },
        { x: -17, y: 0, z: 3.5, url: "https://scaphydata.com", image: "images/arbre8.jpg" },
        { x: -17, y: 1.5, z: -7, url: "https://scaphydata.com", image: "images/arbre9.jpg" },
        { x: -17, y: 0, z: -8.5, url: "https://scaphydata.com", image: "images/arbre300ansRoyaumeUnis.jpg" },
        { x: -17, y: 1.5, z: -7, url: "https://scaphydata.com", image: "images/backgroundArbreDeVie.jpg" },
        { x: -17, y: 0, z: -8.5, url: "https://scaphydata.com", image: "images/lastPictureArbrePousseOmbreGrandArbre.jpg" },
        { x: -17, y: 1.5, z: -10, url: "https://scaphydata.com", image: "images/arbre300ansRoyaumeUnis.jpg" },
        { x: -17, y: 0, z: -11.5, url: "https://scaphydata.com", image: "images/vecteezy_beautiful-expensive-bonsai-tree-on-white-background-ai_30507023.jpg" },
        { x: -17, y: 1.5, z: -13, url: "https://scaphydata.com", image: "images/Logo_Scaphydata_Color.png" }
    ];
    var cubeSize = 1.4;

    for (var i = 0; i < positions.length; i++) {
        // Utilisation de MeshBuilder pour un meilleur contrôle des faces
        var faceUV = new Array(6);
        for (var j = 0; j < 6; j++) {
            faceUV[j] = new BABYLON.Vector4(0, 0, 1, 1);
        }
        
        var box = BABYLON.MeshBuilder.CreateBox("box" + i, { size: cubeSize, faceUV: faceUV }, scene);
        var yPos = (positions[i].y !== undefined) ? positions[i].y : 0;
        box.position = new BABYLON.Vector3(positions[i].x, yPos + cubeSize / 2, positions[i].z);
        
        // Création d'un matériau unique pour chaque boîte avec sa propre texture
        var material = new BABYLON.StandardMaterial("boxMat" + i, scene);
        if (positions[i].image) {
            var texture = new BABYLON.Texture(positions[i].image, scene);
            material.diffuseTexture = texture;
            material.emissiveTexture = texture; // Assure la visibilité sur toutes les faces
        } else {
            material.diffuseColor = new BABYLON.Color3(1, 0, 0); // Fallback color
            material.emissiveColor = new BABYLON.Color3(0.5, 0, 0);
        }
        box.material = material;
        box.checkCollisions = true;

        // On associe l'URL à la boîte
        box.metadata = { url: positions[i].url };

        // Ajout d'un ActionManager pour gérer le clic
        box.actionManager = new BABYLON.ActionManager(scene);
        box.actionManager.registerAction(new BABYLON.ExecuteCodeAction(BABYLON.ActionManager.OnPickTrigger, function (evt) {
            var url = evt.source.metadata.url;
            if (url) {
                window.open(url, "_blank");
            }
        }));
    }

    // Changement du curseur au survol
    scene.onPointerObservable.add(function (pointerInfo) {
        if (pointerInfo.type === BABYLON.PointerEventTypes.POINTERMOVE) {
            var pickResult = scene.pick(scene.pointerX, scene.pointerY);
            if (pickResult.hit && pickResult.pickedMesh && pickResult.pickedMesh.name.indexOf("box") !== -1) {
                canvas.style.cursor = "pointer";
            } else {
                canvas.style.cursor = "default";
            }
        }
    });

    // Lancement de la boucle principale
    scene.onBeforeRenderObservable.add(function () {
        var limit = 49.5; // Un peu moins que 50/2 (25) pour éviter le bord
        if (camera.position.x > limit) camera.position.x = limit;
        if (camera.position.x < -limit) camera.position.x = -limit;
        if (camera.position.z > limit) camera.position.z = limit;
        if (camera.position.z < -limit) camera.position.z = -limit;
    });

    engine.runRenderLoop(function() {
        scene.render();
    });

    // Resize event
    window.addEventListener('resize', function() {
        engine.resize();
    });
}
