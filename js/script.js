// ===== NAVIGATION =====
function goToProduct(url) {
    window.location.href = url;
}

// ===== CATEGORY FILTER =====
function filterByCategory(category, tabEl) {
    const productCards = document.querySelectorAll('.product-card');

    productCards.forEach(card => {
        if (category === 'all' || card.getAttribute('data-category') === category) {
            card.classList.remove('hidden');
        } else {
            card.classList.add('hidden');
        }
    });

    document.querySelectorAll('.category-tab').forEach(tab => {
        tab.classList.remove('active');
    });
    if (tabEl) {
        tabEl.classList.add('active');
    }
}

// ===== MAKERWORLD LINKS (for order emails) =====
const makerworldLinks = {
    'Controller Stand ($12.99)': 'https://makerworld.com/en/models/3010174-organic-controller-support#profileId-3380691',
    'Nintendo Joy-Con Grip ($9.99)': 'https://makerworld.com/en/models/570404-2026-nintendo-switch-single-joy-con-grip?from=search#profileId-490309',
    'Smartphone Stand ($7.99)': 'https://makerworld.com/en/models/1087279-small-smartphone-stand-print-in-place-design?from=recommend#profileId-1969996',
    'Joystick Keycap ($6.99)': 'https://makerworld.com/en/models/2566552-joystick-keycap-keyboastick-arrow?from=recommend#profileId-2829409',
    'Gear Shift Fidget Toy XXL ($8.99)': 'https://makerworld.com/en/models/1504202-gear-shift-fidget-toy-xxl-print-in-place?from=search#profileId-1573968',
    'Decorative F1 Logo ($6.99)': 'https://makerworld.com/en/models/643241-decorative-f1-logo-formula-1?from=recommend',
    'Cup Holder Trashcan ($7.99)': 'https://makerworld.com/en/models/2808436-cup-holder-trashcan?from=recommend#profileId-3125515',
    'Ultimate 360° Gyro Fidget Toy ($8.99)': 'https://makerworld.com/en/models/3238297-ultimate-360deg-gyro-fidget-toy-print-in-place#profileId-3668740',
    'SpinDot Void Fidget Toy ($6.99)': 'https://makerworld.com/en/models/3168271-spindot-void-fidget-pip-26min-optical-illusion#profileId-3581588',
    'Modern Apple Watch Charging Stand ($9.99)': 'https://makerworld.com/en/models/1948056-modern-apple-watch-charging-stand?from=recommend#profileId-2092949',
    'Minimalist Phone Stand ($7.99)': 'https://makerworld.com/en/models/1647795-minimalist-phone-stand?from=search#profileId-1741790',
    'Stitch Phone Holder ($8.99)': 'https://makerworld.com/en/models/2741285-stitch-phone-holder?from=search#profileId-3213870',
    'Modern Phone Stand ($6.99)': 'https://makerworld.com/en/models/127277-phone-stand-no-ams-needed?from=search#profileId-235503',
    'Stylish Phone Stand ($7.99)': 'https://makerworld.com/en/models/1286644-mobile-phone-stand-aesthtic-wiggle-phone-rest?from=search#profileId-1315889',
    'Card Sized Fidget ($8.99)': 'https://makerworld.com/en/models/3122594-4-in-1-ultimate-card-sized-fidget-print-in-place#profileId-3522767',
    'Gamepad and Headset Stand ($12.99)': 'https://makerworld.com/en/models/1524102-gamepad-and-headset-stand-compatible-with-the-a1-m?from=search#profileId-1597459',
    'Fortnite Peely Sprite ($6.99)': 'https://makerworld.com/en/models/3104948-fortnite-peely-sprite?from=search#profileId-3500349',
    'Fortnite V-Bucks ($6.99)': 'https://makerworld.com/en/models/864472-fortnite-v-bucks?from=search#profileId-815393',
    'Switch 2 Joy-Con Mouse Adapter ($9.99)': 'https://makerworld.com/en/models/1455279-switch-2-joycon-2-mouse-adapter-ergonomic-design?from=search#profileId-1516600',
    'Easy Cable Winder ($4.99)': 'https://makerworld.com/en/models/1509676-easy-cable-winder?from=search#profileId-1580462',
    'Toothpaste Squeezer 2.0 ($4.99)': 'https://makerworld.com/en/models/2511178-toothpaste-squeezer-2-0-print-in-place?from=recommend#profileId-2761642'
};

// ===== MULTI-PRODUCT ORDER FORM =====
function getProductOptionsHTML() {
    let optionsHTML = '<option value="">-- Select Product --</option>';
    Object.keys(makerworldLinks).forEach(name => {
        optionsHTML += '<option value="' + name + '">' + name + '</option>';
    });
    optionsHTML += '<option value="Custom Order">Custom Order</option>';
    return optionsHTML;
}

let orderItemCount = 1;

function addProductRow() {
    orderItemCount++;
    const container = document.getElementById('order-items');
    if (!container) return;

    const row = document.createElement('div');
    row.className = 'order-item';
    row.innerHTML =
        '<select name="product_' + orderItemCount + '" class="order-product" required onchange="updateOrderSummary()">' + getProductOptionsHTML() + '</select>' +
        '<input type="number" name="quantity_' + orderItemCount + '" class="order-quantity" placeholder="Qty" value="1" min="1" required onchange="updateOrderSummary()">' +
        '<button type="button" class="remove-item-btn" onclick="removeProductRow(this)">✕</button>';

    container.appendChild(row);
    updateOrderSummary();
}

function removeProductRow(button) {
    const row = button.closest('.order-item');
    if (row) {
        row.remove();
        updateOrderSummary();
    }
}

function updateOrderSummary() {
    const rows = document.querySelectorAll('.order-item');
    const lines = [];

    rows.forEach(row => {
        const select = row.querySelector('.order-product');
        const qtyInput = row.querySelector('.order-quantity');
        if (select && select.value) {
            const qty = qtyInput ? qtyInput.value : 1;
            const link = makerworldLinks[select.value] || 'N/A - Custom design';
            lines.push(select.value + ' x' + qty + ' - MakerWorld: ' + link);
        }
    });

    const summaryField = document.getElementById('order-summary');
    if (summaryField) {
        summaryField.value = lines.join('\n');
    }
}

// ===== IMAGE GALLERY VARIABLES =====
let currentImageIndex = 1;
const totalImages = 5;

let nintendoImageIndex = 1;
const nintendoTotalImages = 4;

let phoneImageIndex = 1;
const phoneTotalImages = 4;

let joystickImageIndex = 1;
const joystickTotalImages = 4;

let gearImageIndex = 1;
const gearTotalImages = 4;

let f1LogoImageIndex = 1;
const f1LogoTotalImages = 4;

let cupHolderImageIndex = 1;
const cupHolderTotalImages = 2;

let gyroImageIndex = 1;
const gyroTotalImages = 4;

let spindotImageIndex = 1;
const spindotTotalImages = 4;

let watchStandImageIndex = 1;
const watchStandTotalImages = 4;

let minimalStandImageIndex = 1;
const minimalStandTotalImages = 4;

let stitchHolderImageIndex = 1;
const stitchHolderTotalImages = 4;

let noAmsStandImageIndex = 1;
const noAmsStandTotalImages = 4;

let stylishStandImageIndex = 1;
const stylishStandTotalImages = 4;

let cardFidgetImageIndex = 1;
const cardFidgetTotalImages = 4;

let gamepadStandImageIndex = 1;
const gamepadStandTotalImages = 4;

let peelyImageIndex = 1;
const peelyTotalImages = 3;

let vbucksImageIndex = 1;
const vbucksTotalImages = 4;

let mouseAdapterImageIndex = 1;
const mouseAdapterTotalImages = 4;

let cableWinderImageIndex = 1;
const cableWinderTotalImages = 4;

let toothpasteImageIndex = 1;
const toothpasteTotalImages = 4;

// ===== CONTROLLER STAND GALLERY =====
// ===== NEXT IMAGE =====
function nextImage(event) {
    if (event) event.stopPropagation();
    if (currentImageIndex < totalImages) {
        currentImageIndex++;
    } else {
        currentImageIndex = 1; // Loop back to first
    }
    updateImage();
}

// ===== PREVIOUS IMAGE =====
function prevImage(event) {
    if (event) event.stopPropagation();
    if (currentImageIndex > 1) {
        currentImageIndex--;
    } else {
        currentImageIndex = totalImages; // Loop to last
    }
    updateImage();
}

// ===== UPDATE IMAGE DISPLAY =====
function updateImage() {
    const imageSrc = 'images/controller-stand-' + currentImageIndex + '.jpg';
    const mainImage = document.getElementById('main-image');
    const counter = document.getElementById('current-image');
    
    if (mainImage) {
        mainImage.src = imageSrc;
        mainImage.onerror = function() {
            this.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Crect fill='%23f0f0f0' width='200' height='200'/%3E%3Ctext x='50%' y='50%' font-size='16' fill='%23999' text-anchor='middle' dominant-baseline='middle'%3EImage " + currentImageIndex + "%3C/text%3E%3C/svg%3E";
        };
    }
    
    if (counter) {
        counter.textContent = currentImageIndex;
    }
}

// ===== NINTENDO JOY-CON GALLERY =====
// ===== NEXT IMAGE (NINTENDO) =====
function nextNintendoImage(event) {
    if (event) event.stopPropagation();
    if (nintendoImageIndex < nintendoTotalImages) {
        nintendoImageIndex++;
    } else {
        nintendoImageIndex = 1; // Loop back to first
    }
    updateNintendoImage();
}

// ===== PREVIOUS IMAGE (NINTENDO) =====
function prevNintendoImage(event) {
    if (event) event.stopPropagation();
    if (nintendoImageIndex > 1) {
        nintendoImageIndex--;
    } else {
        nintendoImageIndex = nintendoTotalImages; // Loop to last
    }
    updateNintendoImage();
}

// ===== UPDATE NINTENDO IMAGE DISPLAY =====
function updateNintendoImage() {
    const imageSrc = 'images/nintendo-joycon-' + nintendoImageIndex + '.jpg';
    const mainImage = document.getElementById('nintendo-main-image');
    const counter = document.getElementById('nintendo-current-image');
    
    if (mainImage) {
        mainImage.src = imageSrc;
        mainImage.onerror = function() {
            this.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Crect fill='%23f0f0f0' width='200' height='200'/%3E%3Ctext x='50%' y='50%' font-size='16' fill='%23999' text-anchor='middle' dominant-baseline='middle'%3EImage " + nintendoImageIndex + "%3C/text%3E%3C/svg%3E";
        };
    }
    
    if (counter) {
        counter.textContent = nintendoImageIndex;
    }
}

// ===== SMARTPHONE STAND GALLERY =====
// ===== NEXT IMAGE (PHONE STAND) =====
function nextPhoneImage(event) {
    if (event) event.stopPropagation();
    if (phoneImageIndex < phoneTotalImages) {
        phoneImageIndex++;
    } else {
        phoneImageIndex = 1; // Loop back to first
    }
    updatePhoneImage();
}

// ===== PREVIOUS IMAGE (PHONE STAND) =====
function prevPhoneImage(event) {
    if (event) event.stopPropagation();
    if (phoneImageIndex > 1) {
        phoneImageIndex--;
    } else {
        phoneImageIndex = phoneTotalImages; // Loop to last
    }
    updatePhoneImage();
}

// ===== UPDATE PHONE STAND IMAGE DISPLAY =====
function updatePhoneImage() {
    const imageSrc = 'images/smartphone-stand-' + phoneImageIndex + '.jpg';
    const mainImage = document.getElementById('phone-main-image');
    const counter = document.getElementById('phone-current-image');

    if (mainImage) {
        mainImage.src = imageSrc;
        mainImage.onerror = function() {
            this.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Crect fill='%23f0f0f0' width='200' height='200'/%3E%3Ctext x='50%' y='50%' font-size='16' fill='%23999' text-anchor='middle' dominant-baseline='middle'%3EImage " + phoneImageIndex + "%3C/text%3E%3C/svg%3E";
        };
    }

    if (counter) {
        counter.textContent = phoneImageIndex;
    }
}

// ===== JOYSTICK KEYCAP GALLERY =====
// ===== NEXT IMAGE (JOYSTICK) =====
function nextJoystickImage(event) {
    if (event) event.stopPropagation();
    if (joystickImageIndex < joystickTotalImages) {
        joystickImageIndex++;
    } else {
        joystickImageIndex = 1; // Loop back to first
    }
    updateJoystickImage();
}

// ===== PREVIOUS IMAGE (JOYSTICK) =====
function prevJoystickImage(event) {
    if (event) event.stopPropagation();
    if (joystickImageIndex > 1) {
        joystickImageIndex--;
    } else {
        joystickImageIndex = joystickTotalImages; // Loop to last
    }
    updateJoystickImage();
}

// ===== UPDATE JOYSTICK IMAGE DISPLAY =====
function updateJoystickImage() {
    const imageSrc = 'images/joystick-keycap-' + joystickImageIndex + '.jpg';
    const mainImage = document.getElementById('joystick-main-image');
    const counter = document.getElementById('joystick-current-image');

    if (mainImage) {
        mainImage.src = imageSrc;
        mainImage.onerror = function() {
            this.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Crect fill='%23f0f0f0' width='200' height='200'/%3E%3Ctext x='50%' y='50%' font-size='16' fill='%23999' text-anchor='middle' dominant-baseline='middle'%3EImage " + joystickImageIndex + "%3C/text%3E%3C/svg%3E";
        };
    }

    if (counter) {
        counter.textContent = joystickImageIndex;
    }
}

// ===== GEAR SHIFT FIDGET TOY GALLERY =====
// ===== NEXT IMAGE (GEAR) =====
function nextGearImage(event) {
    if (event) event.stopPropagation();
    if (gearImageIndex < gearTotalImages) {
        gearImageIndex++;
    } else {
        gearImageIndex = 1; // Loop back to first
    }
    updateGearImage();
}

// ===== PREVIOUS IMAGE (GEAR) =====
function prevGearImage(event) {
    if (event) event.stopPropagation();
    if (gearImageIndex > 1) {
        gearImageIndex--;
    } else {
        gearImageIndex = gearTotalImages; // Loop to last
    }
    updateGearImage();
}

// ===== UPDATE GEAR IMAGE DISPLAY =====
function updateGearImage() {
    const imageSrc = 'images/gear-shift-fidget-toy-' + gearImageIndex + '.jpg';
    const mainImage = document.getElementById('gear-main-image');
    const counter = document.getElementById('gear-current-image');

    if (mainImage) {
        mainImage.src = imageSrc;
        mainImage.onerror = function() {
            this.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Crect fill='%23f0f0f0' width='200' height='200'/%3E%3Ctext x='50%' y='50%' font-size='16' fill='%23999' text-anchor='middle' dominant-baseline='middle'%3EImage " + gearImageIndex + "%3C/text%3E%3C/svg%3E";
        };
    }

    if (counter) {
        counter.textContent = gearImageIndex;
    }
}

// ===== DECORATIVE F1 LOGO GALLERY =====
// ===== NEXT IMAGE (F1 LOGO) =====
function nextF1LogoImage(event) {
    if (event) event.stopPropagation();
    if (f1LogoImageIndex < f1LogoTotalImages) {
        f1LogoImageIndex++;
    } else {
        f1LogoImageIndex = 1; // Loop back to first
    }
    updateF1LogoImage();
}

// ===== PREVIOUS IMAGE (F1 LOGO) =====
function prevF1LogoImage(event) {
    if (event) event.stopPropagation();
    if (f1LogoImageIndex > 1) {
        f1LogoImageIndex--;
    } else {
        f1LogoImageIndex = f1LogoTotalImages; // Loop to last
    }
    updateF1LogoImage();
}

// ===== UPDATE F1 LOGO IMAGE DISPLAY =====
function updateF1LogoImage() {
    const imageSrc = 'images/f1-logo-' + f1LogoImageIndex + '.jpg';
    const mainImage = document.getElementById('f1-logo-main-image');
    const counter = document.getElementById('f1-logo-current-image');

    if (mainImage) {
        mainImage.src = imageSrc;
        mainImage.onerror = function() {
            this.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Crect fill='%23f0f0f0' width='200' height='200'/%3E%3Ctext x='50%' y='50%' font-size='16' fill='%23999' text-anchor='middle' dominant-baseline='middle'%3EImage " + f1LogoImageIndex + "%3C/text%3E%3C/svg%3E";
        };
    }

    if (counter) {
        counter.textContent = f1LogoImageIndex;
    }
}

// ===== CUP HOLDER TRASHCAN GALLERY =====
// ===== NEXT IMAGE (CUP HOLDER) =====
function nextCupHolderImage(event) {
    if (event) event.stopPropagation();
    if (cupHolderImageIndex < cupHolderTotalImages) {
        cupHolderImageIndex++;
    } else {
        cupHolderImageIndex = 1; // Loop back to first
    }
    updateCupHolderImage();
}

// ===== PREVIOUS IMAGE (CUP HOLDER) =====
function prevCupHolderImage(event) {
    if (event) event.stopPropagation();
    if (cupHolderImageIndex > 1) {
        cupHolderImageIndex--;
    } else {
        cupHolderImageIndex = cupHolderTotalImages; // Loop to last
    }
    updateCupHolderImage();
}

// ===== UPDATE CUP HOLDER IMAGE DISPLAY =====
function updateCupHolderImage() {
    const imageSrc = 'images/cup-holder-trashcan-' + cupHolderImageIndex + '.jpg';
    const mainImage = document.getElementById('cup-holder-main-image');
    const counter = document.getElementById('cup-holder-current-image');

    if (mainImage) {
        mainImage.src = imageSrc;
        mainImage.onerror = function() {
            this.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Crect fill='%23f0f0f0' width='200' height='200'/%3E%3Ctext x='50%' y='50%' font-size='16' fill='%23999' text-anchor='middle' dominant-baseline='middle'%3EImage " + cupHolderImageIndex + "%3C/text%3E%3C/svg%3E";
        };
    }

    if (counter) {
        counter.textContent = cupHolderImageIndex;
    }
}

// ===== GYRO FIDGET TOY GALLERY =====
// ===== NEXT IMAGE (GYRO) =====
function nextGyroImage(event) {
    if (event) event.stopPropagation();
    if (gyroImageIndex < gyroTotalImages) {
        gyroImageIndex++;
    } else {
        gyroImageIndex = 1; // Loop back to first
    }
    updateGyroImage();
}

// ===== PREVIOUS IMAGE (GYRO) =====
function prevGyroImage(event) {
    if (event) event.stopPropagation();
    if (gyroImageIndex > 1) {
        gyroImageIndex--;
    } else {
        gyroImageIndex = gyroTotalImages; // Loop to last
    }
    updateGyroImage();
}

// ===== UPDATE GYRO IMAGE DISPLAY =====
function updateGyroImage() {
    const imageSrc = 'images/gyro-fidget-toy-' + gyroImageIndex + '.jpg';
    const mainImage = document.getElementById('gyro-main-image');
    const counter = document.getElementById('gyro-current-image');

    if (mainImage) {
        mainImage.src = imageSrc;
        mainImage.onerror = function() {
            this.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Crect fill='%23f0f0f0' width='200' height='200'/%3E%3Ctext x='50%' y='50%' font-size='16' fill='%23999' text-anchor='middle' dominant-baseline='middle'%3EImage " + gyroImageIndex + "%3C/text%3E%3C/svg%3E";
        };
    }

    if (counter) {
        counter.textContent = gyroImageIndex;
    }
}

// ===== SPINDOT VOID GALLERY =====
// ===== NEXT IMAGE (SPINDOT) =====
function nextSpindotImage(event) {
    if (event) event.stopPropagation();
    if (spindotImageIndex < spindotTotalImages) {
        spindotImageIndex++;
    } else {
        spindotImageIndex = 1; // Loop back to first
    }
    updateSpindotImage();
}

// ===== PREVIOUS IMAGE (SPINDOT) =====
function prevSpindotImage(event) {
    if (event) event.stopPropagation();
    if (spindotImageIndex > 1) {
        spindotImageIndex--;
    } else {
        spindotImageIndex = spindotTotalImages; // Loop to last
    }
    updateSpindotImage();
}

// ===== UPDATE SPINDOT IMAGE DISPLAY =====
function updateSpindotImage() {
    const imageSrc = 'images/spindot-void-' + spindotImageIndex + '.jpg';
    const mainImage = document.getElementById('spindot-main-image');
    const counter = document.getElementById('spindot-current-image');

    if (mainImage) {
        mainImage.src = imageSrc;
        mainImage.onerror = function() {
            this.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Crect fill='%23f0f0f0' width='200' height='200'/%3E%3Ctext x='50%' y='50%' font-size='16' fill='%23999' text-anchor='middle' dominant-baseline='middle'%3EImage " + spindotImageIndex + "%3C/text%3E%3C/svg%3E";
        };
    }

    if (counter) {
        counter.textContent = spindotImageIndex;
    }
}

// ===== APPLE WATCH CHARGING STAND GALLERY =====
// ===== NEXT IMAGE (WATCH STAND) =====
function nextWatchStandImage(event) {
    if (event) event.stopPropagation();
    if (watchStandImageIndex < watchStandTotalImages) {
        watchStandImageIndex++;
    } else {
        watchStandImageIndex = 1; // Loop back to first
    }
    updateWatchStandImage();
}

// ===== PREVIOUS IMAGE (WATCH STAND) =====
function prevWatchStandImage(event) {
    if (event) event.stopPropagation();
    if (watchStandImageIndex > 1) {
        watchStandImageIndex--;
    } else {
        watchStandImageIndex = watchStandTotalImages; // Loop to last
    }
    updateWatchStandImage();
}

// ===== UPDATE WATCH STAND IMAGE DISPLAY =====
function updateWatchStandImage() {
    const imageSrc = 'images/apple-watch-stand-' + watchStandImageIndex + '.jpg';
    const mainImage = document.getElementById('watch-stand-main-image');
    const counter = document.getElementById('watch-stand-current-image');

    if (mainImage) {
        mainImage.src = imageSrc;
        mainImage.onerror = function() {
            this.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Crect fill='%23f0f0f0' width='200' height='200'/%3E%3Ctext x='50%' y='50%' font-size='16' fill='%23999' text-anchor='middle' dominant-baseline='middle'%3EImage " + watchStandImageIndex + "%3C/text%3E%3C/svg%3E";
        };
    }

    if (counter) {
        counter.textContent = watchStandImageIndex;
    }
}

// ===== MINIMALIST PHONE STAND GALLERY =====
// ===== NEXT IMAGE (MINIMAL STAND) =====
function nextMinimalStandImage(event) {
    if (event) event.stopPropagation();
    if (minimalStandImageIndex < minimalStandTotalImages) {
        minimalStandImageIndex++;
    } else {
        minimalStandImageIndex = 1; // Loop back to first
    }
    updateMinimalStandImage();
}

// ===== PREVIOUS IMAGE (MINIMAL STAND) =====
function prevMinimalStandImage(event) {
    if (event) event.stopPropagation();
    if (minimalStandImageIndex > 1) {
        minimalStandImageIndex--;
    } else {
        minimalStandImageIndex = minimalStandTotalImages; // Loop to last
    }
    updateMinimalStandImage();
}

// ===== UPDATE MINIMAL STAND IMAGE DISPLAY =====
function updateMinimalStandImage() {
    const imageSrc = 'images/minimalist-phone-stand-' + minimalStandImageIndex + '.jpg';
    const mainImage = document.getElementById('minimal-stand-main-image');
    const counter = document.getElementById('minimal-stand-current-image');

    if (mainImage) {
        mainImage.src = imageSrc;
        mainImage.onerror = function() {
            this.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Crect fill='%23f0f0f0' width='200' height='200'/%3E%3Ctext x='50%' y='50%' font-size='16' fill='%23999' text-anchor='middle' dominant-baseline='middle'%3EImage " + minimalStandImageIndex + "%3C/text%3E%3C/svg%3E";
        };
    }

    if (counter) {
        counter.textContent = minimalStandImageIndex;
    }
}

// ===== STITCH PHONE HOLDER GALLERY =====
// ===== NEXT IMAGE (STITCH HOLDER) =====
function nextStitchHolderImage(event) {
    if (event) event.stopPropagation();
    if (stitchHolderImageIndex < stitchHolderTotalImages) {
        stitchHolderImageIndex++;
    } else {
        stitchHolderImageIndex = 1; // Loop back to first
    }
    updateStitchHolderImage();
}

// ===== PREVIOUS IMAGE (STITCH HOLDER) =====
function prevStitchHolderImage(event) {
    if (event) event.stopPropagation();
    if (stitchHolderImageIndex > 1) {
        stitchHolderImageIndex--;
    } else {
        stitchHolderImageIndex = stitchHolderTotalImages; // Loop to last
    }
    updateStitchHolderImage();
}

// ===== UPDATE STITCH HOLDER IMAGE DISPLAY =====
function updateStitchHolderImage() {
    const imageSrc = 'images/stitch-phone-holder-' + stitchHolderImageIndex + '.jpg';
    const mainImage = document.getElementById('stitch-holder-main-image');
    const counter = document.getElementById('stitch-holder-current-image');

    if (mainImage) {
        mainImage.src = imageSrc;
        mainImage.onerror = function() {
            this.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Crect fill='%23f0f0f0' width='200' height='200'/%3E%3Ctext x='50%' y='50%' font-size='16' fill='%23999' text-anchor='middle' dominant-baseline='middle'%3EImage " + stitchHolderImageIndex + "%3C/text%3E%3C/svg%3E";
        };
    }

    if (counter) {
        counter.textContent = stitchHolderImageIndex;
    }
}

// ===== PHONE STAND NO AMS GALLERY =====
// ===== NEXT IMAGE (NO AMS STAND) =====
function nextNoAmsStandImage(event) {
    if (event) event.stopPropagation();
    if (noAmsStandImageIndex < noAmsStandTotalImages) {
        noAmsStandImageIndex++;
    } else {
        noAmsStandImageIndex = 1; // Loop back to first
    }
    updateNoAmsStandImage();
}

// ===== PREVIOUS IMAGE (NO AMS STAND) =====
function prevNoAmsStandImage(event) {
    if (event) event.stopPropagation();
    if (noAmsStandImageIndex > 1) {
        noAmsStandImageIndex--;
    } else {
        noAmsStandImageIndex = noAmsStandTotalImages; // Loop to last
    }
    updateNoAmsStandImage();
}

// ===== UPDATE NO AMS STAND IMAGE DISPLAY =====
function updateNoAmsStandImage() {
    const imageSrc = 'images/modern-phone-stand-' + noAmsStandImageIndex + '.jpg';
    const mainImage = document.getElementById('no-ams-stand-main-image');
    const counter = document.getElementById('no-ams-stand-current-image');

    if (mainImage) {
        mainImage.src = imageSrc;
        mainImage.onerror = function() {
            this.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Crect fill='%23f0f0f0' width='200' height='200'/%3E%3Ctext x='50%' y='50%' font-size='16' fill='%23999' text-anchor='middle' dominant-baseline='middle'%3EImage " + noAmsStandImageIndex + "%3C/text%3E%3C/svg%3E";
        };
    }

    if (counter) {
        counter.textContent = noAmsStandImageIndex;
    }
}

// ===== STYLISH PHONE STAND GALLERY =====
// ===== NEXT IMAGE (STYLISH STAND) =====
function nextStylishStandImage(event) {
    if (event) event.stopPropagation();
    if (stylishStandImageIndex < stylishStandTotalImages) {
        stylishStandImageIndex++;
    } else {
        stylishStandImageIndex = 1; // Loop back to first
    }
    updateStylishStandImage();
}

// ===== PREVIOUS IMAGE (STYLISH STAND) =====
function prevStylishStandImage(event) {
    if (event) event.stopPropagation();
    if (stylishStandImageIndex > 1) {
        stylishStandImageIndex--;
    } else {
        stylishStandImageIndex = stylishStandTotalImages; // Loop to last
    }
    updateStylishStandImage();
}

// ===== UPDATE STYLISH STAND IMAGE DISPLAY =====
function updateStylishStandImage() {
    const imageSrc = 'images/stylish-phone-stand-' + stylishStandImageIndex + '.jpg';
    const mainImage = document.getElementById('stylish-stand-main-image');
    const counter = document.getElementById('stylish-stand-current-image');

    if (mainImage) {
        mainImage.src = imageSrc;
        mainImage.onerror = function() {
            this.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Crect fill='%23f0f0f0' width='200' height='200'/%3E%3Ctext x='50%' y='50%' font-size='16' fill='%23999' text-anchor='middle' dominant-baseline='middle'%3EImage " + stylishStandImageIndex + "%3C/text%3E%3C/svg%3E";
        };
    }

    if (counter) {
        counter.textContent = stylishStandImageIndex;
    }
}

// ===== CARD SIZED FIDGET GALLERY =====
// ===== NEXT IMAGE (CARD FIDGET) =====
function nextCardFidgetImage(event) {
    if (event) event.stopPropagation();
    if (cardFidgetImageIndex < cardFidgetTotalImages) {
        cardFidgetImageIndex++;
    } else {
        cardFidgetImageIndex = 1; // Loop back to first
    }
    updateCardFidgetImage();
}

// ===== PREVIOUS IMAGE (CARD FIDGET) =====
function prevCardFidgetImage(event) {
    if (event) event.stopPropagation();
    if (cardFidgetImageIndex > 1) {
        cardFidgetImageIndex--;
    } else {
        cardFidgetImageIndex = cardFidgetTotalImages; // Loop to last
    }
    updateCardFidgetImage();
}

// ===== UPDATE CARD FIDGET IMAGE DISPLAY =====
function updateCardFidgetImage() {
    const imageSrc = 'images/card-sized-fidget-' + cardFidgetImageIndex + '.jpg';
    const mainImage = document.getElementById('card-fidget-main-image');
    const counter = document.getElementById('card-fidget-current-image');

    if (mainImage) {
        mainImage.src = imageSrc;
        mainImage.onerror = function() {
            this.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Crect fill='%23f0f0f0' width='200' height='200'/%3E%3Ctext x='50%' y='50%' font-size='16' fill='%23999' text-anchor='middle' dominant-baseline='middle'%3EImage " + cardFidgetImageIndex + "%3C/text%3E%3C/svg%3E";
        };
    }

    if (counter) {
        counter.textContent = cardFidgetImageIndex;
    }
}

// ===== GAMEPAD AND HEADSET STAND GALLERY =====
// ===== NEXT IMAGE (GAMEPAD STAND) =====
function nextGamepadStandImage(event) {
    if (event) event.stopPropagation();
    if (gamepadStandImageIndex < gamepadStandTotalImages) {
        gamepadStandImageIndex++;
    } else {
        gamepadStandImageIndex = 1; // Loop back to first
    }
    updateGamepadStandImage();
}

// ===== PREVIOUS IMAGE (GAMEPAD STAND) =====
function prevGamepadStandImage(event) {
    if (event) event.stopPropagation();
    if (gamepadStandImageIndex > 1) {
        gamepadStandImageIndex--;
    } else {
        gamepadStandImageIndex = gamepadStandTotalImages; // Loop to last
    }
    updateGamepadStandImage();
}

// ===== UPDATE GAMEPAD STAND IMAGE DISPLAY =====
function updateGamepadStandImage() {
    const imageSrc = 'images/gamepad-headset-stand-' + gamepadStandImageIndex + '.jpg';
    const mainImage = document.getElementById('gamepad-stand-main-image');
    const counter = document.getElementById('gamepad-stand-current-image');

    if (mainImage) {
        mainImage.src = imageSrc;
        mainImage.onerror = function() {
            this.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Crect fill='%23f0f0f0' width='200' height='200'/%3E%3Ctext x='50%' y='50%' font-size='16' fill='%23999' text-anchor='middle' dominant-baseline='middle'%3EImage " + gamepadStandImageIndex + "%3C/text%3E%3C/svg%3E";
        };
    }

    if (counter) {
        counter.textContent = gamepadStandImageIndex;
    }
}

// ===== FORTNITE PEELY SPRITE GALLERY =====
// ===== NEXT IMAGE (PEELY) =====
function nextPeelyImage(event) {
    if (event) event.stopPropagation();
    if (peelyImageIndex < peelyTotalImages) {
        peelyImageIndex++;
    } else {
        peelyImageIndex = 1; // Loop back to first
    }
    updatePeelyImage();
}

// ===== PREVIOUS IMAGE (PEELY) =====
function prevPeelyImage(event) {
    if (event) event.stopPropagation();
    if (peelyImageIndex > 1) {
        peelyImageIndex--;
    } else {
        peelyImageIndex = peelyTotalImages; // Loop to last
    }
    updatePeelyImage();
}

// ===== UPDATE PEELY IMAGE DISPLAY =====
function updatePeelyImage() {
    const imageSrc = 'images/fortnite-peely-' + peelyImageIndex + '.jpg';
    const mainImage = document.getElementById('peely-main-image');
    const counter = document.getElementById('peely-current-image');

    if (mainImage) {
        mainImage.src = imageSrc;
        mainImage.onerror = function() {
            this.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Crect fill='%23f0f0f0' width='200' height='200'/%3E%3Ctext x='50%' y='50%' font-size='16' fill='%23999' text-anchor='middle' dominant-baseline='middle'%3EImage " + peelyImageIndex + "%3C/text%3E%3C/svg%3E";
        };
    }

    if (counter) {
        counter.textContent = peelyImageIndex;
    }
}

// ===== FORTNITE V-BUCKS GALLERY =====
// ===== NEXT IMAGE (V-BUCKS) =====
function nextVbucksImage(event) {
    if (event) event.stopPropagation();
    if (vbucksImageIndex < vbucksTotalImages) {
        vbucksImageIndex++;
    } else {
        vbucksImageIndex = 1; // Loop back to first
    }
    updateVbucksImage();
}

// ===== PREVIOUS IMAGE (V-BUCKS) =====
function prevVbucksImage(event) {
    if (event) event.stopPropagation();
    if (vbucksImageIndex > 1) {
        vbucksImageIndex--;
    } else {
        vbucksImageIndex = vbucksTotalImages; // Loop to last
    }
    updateVbucksImage();
}

// ===== UPDATE V-BUCKS IMAGE DISPLAY =====
function updateVbucksImage() {
    const imageSrc = 'images/fortnite-vbucks-' + vbucksImageIndex + '.jpg';
    const mainImage = document.getElementById('vbucks-main-image');
    const counter = document.getElementById('vbucks-current-image');

    if (mainImage) {
        mainImage.src = imageSrc;
        mainImage.onerror = function() {
            this.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Crect fill='%23f0f0f0' width='200' height='200'/%3E%3Ctext x='50%' y='50%' font-size='16' fill='%23999' text-anchor='middle' dominant-baseline='middle'%3EImage " + vbucksImageIndex + "%3C/text%3E%3C/svg%3E";
        };
    }

    if (counter) {
        counter.textContent = vbucksImageIndex;
    }
}

// ===== JOY-CON MOUSE ADAPTER GALLERY =====
// ===== NEXT IMAGE (MOUSE ADAPTER) =====
function nextMouseAdapterImage(event) {
    if (event) event.stopPropagation();
    if (mouseAdapterImageIndex < mouseAdapterTotalImages) {
        mouseAdapterImageIndex++;
    } else {
        mouseAdapterImageIndex = 1; // Loop back to first
    }
    updateMouseAdapterImage();
}

// ===== PREVIOUS IMAGE (MOUSE ADAPTER) =====
function prevMouseAdapterImage(event) {
    if (event) event.stopPropagation();
    if (mouseAdapterImageIndex > 1) {
        mouseAdapterImageIndex--;
    } else {
        mouseAdapterImageIndex = mouseAdapterTotalImages; // Loop to last
    }
    updateMouseAdapterImage();
}

// ===== UPDATE MOUSE ADAPTER IMAGE DISPLAY =====
function updateMouseAdapterImage() {
    const imageSrc = 'images/joycon-mouse-adapter-' + mouseAdapterImageIndex + '.jpg';
    const mainImage = document.getElementById('mouse-adapter-main-image');
    const counter = document.getElementById('mouse-adapter-current-image');

    if (mainImage) {
        mainImage.src = imageSrc;
        mainImage.onerror = function() {
            this.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Crect fill='%23f0f0f0' width='200' height='200'/%3E%3Ctext x='50%' y='50%' font-size='16' fill='%23999' text-anchor='middle' dominant-baseline='middle'%3EImage " + mouseAdapterImageIndex + "%3C/text%3E%3C/svg%3E";
        };
    }

    if (counter) {
        counter.textContent = mouseAdapterImageIndex;
    }
}

// ===== EASY CABLE WINDER GALLERY =====
// ===== NEXT IMAGE (CABLE WINDER) =====
function nextCableWinderImage(event) {
    if (event) event.stopPropagation();
    if (cableWinderImageIndex < cableWinderTotalImages) {
        cableWinderImageIndex++;
    } else {
        cableWinderImageIndex = 1; // Loop back to first
    }
    updateCableWinderImage();
}

// ===== PREVIOUS IMAGE (CABLE WINDER) =====
function prevCableWinderImage(event) {
    if (event) event.stopPropagation();
    if (cableWinderImageIndex > 1) {
        cableWinderImageIndex--;
    } else {
        cableWinderImageIndex = cableWinderTotalImages; // Loop to last
    }
    updateCableWinderImage();
}

// ===== UPDATE CABLE WINDER IMAGE DISPLAY =====
function updateCableWinderImage() {
    const imageSrc = 'images/cable-winder-' + cableWinderImageIndex + '.jpg';
    const mainImage = document.getElementById('cable-winder-main-image');
    const counter = document.getElementById('cable-winder-current-image');

    if (mainImage) {
        mainImage.src = imageSrc;
        mainImage.onerror = function() {
            this.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Crect fill='%23f0f0f0' width='200' height='200'/%3E%3Ctext x='50%' y='50%' font-size='16' fill='%23999' text-anchor='middle' dominant-baseline='middle'%3EImage " + cableWinderImageIndex + "%3C/text%3E%3C/svg%3E";
        };
    }

    if (counter) {
        counter.textContent = cableWinderImageIndex;
    }
}

// ===== TOOTHPASTE SQUEEZER GALLERY =====
// ===== NEXT IMAGE (TOOTHPASTE) =====
function nextToothpasteImage(event) {
    if (event) event.stopPropagation();
    if (toothpasteImageIndex < toothpasteTotalImages) {
        toothpasteImageIndex++;
    } else {
        toothpasteImageIndex = 1; // Loop back to first
    }
    updateToothpasteImage();
}

// ===== PREVIOUS IMAGE (TOOTHPASTE) =====
function prevToothpasteImage(event) {
    if (event) event.stopPropagation();
    if (toothpasteImageIndex > 1) {
        toothpasteImageIndex--;
    } else {
        toothpasteImageIndex = toothpasteTotalImages; // Loop to last
    }
    updateToothpasteImage();
}

// ===== UPDATE TOOTHPASTE IMAGE DISPLAY =====
function updateToothpasteImage() {
    const imageSrc = 'images/toothpaste-squeezer-' + toothpasteImageIndex + '.jpg';
    const mainImage = document.getElementById('toothpaste-main-image');
    const counter = document.getElementById('toothpaste-current-image');

    if (mainImage) {
        mainImage.src = imageSrc;
        mainImage.onerror = function() {
            this.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Crect fill='%23f0f0f0' width='200' height='200'/%3E%3Ctext x='50%' y='50%' font-size='16' fill='%23999' text-anchor='middle' dominant-baseline='middle'%3EImage " + toothpasteImageIndex + "%3C/text%3E%3C/svg%3E";
        };
    }

    if (counter) {
        counter.textContent = toothpasteImageIndex;
    }
}

// ===== IMAGE GALLERY FUNCTION =====
function changeImage(imageSrc, viewLabel) {
    const mainImage = document.getElementById('main-image');
    if (mainImage) {
        mainImage.src = imageSrc;
        mainImage.onerror = function() {
            // If image fails to load, show placeholder
            this.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Crect fill='%23f0f0f0' width='200' height='200'/%3E%3Ctext x='50%' y='45%' font-size='16' fill='%23999' text-anchor='middle' dominant-baseline='middle'%3E" + viewLabel + "%3C/text%3E%3Ctext x='50%' y='55%' font-size='12' fill='%23aaa' text-anchor='middle' dominant-baseline='middle'%3EImage not uploaded yet%3C/text%3E%3C/svg%3E";
        };
    }
}

// ===== SMOOTH SCROLLING FOR NAVIGATION LINKS =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ===== SEARCH FUNCTIONALITY =====
function searchProducts() {
    const searchInput = document.getElementById('search-input');
    const searchTerm = searchInput.value.toLowerCase();
    const productCards = document.querySelectorAll('.product-card');
    let visibleCount = 0;

    productCards.forEach(card => {
        const productName = card.getAttribute('data-product');
        
        if (searchTerm === '' || productName.includes(searchTerm)) {
            card.classList.remove('hidden');
            visibleCount++;
        } else {
            card.classList.add('hidden');
        }
    });

    // Show/hide no results message
    let noResultsDiv = document.getElementById('no-results-message');
    if (visibleCount === 0 && searchTerm !== '') {
        if (!noResultsDiv) {
            noResultsDiv = document.createElement('div');
            noResultsDiv.id = 'no-results-message';
            noResultsDiv.className = 'no-results';
            noResultsDiv.innerHTML = `
                <h3>❌ No Products Found</h3>
                <p>Sorry, we couldn't find any products matching "<strong>${searchTerm}</strong>"</p>
                <p>Try searching for: water, controller, grip, stand, or keycap</p>
            `;
            const productsGrid = document.querySelector('.products-grid');
            productsGrid.appendChild(noResultsDiv);
        }
    } else if (noResultsDiv) {
        noResultsDiv.remove();
    }

    // Scroll to results
    if (searchTerm !== '') {
        document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
    }
}

function clearSearch() {
    document.getElementById('search-input').value = '';
    searchProducts();
    document.getElementById('search-input').focus();
}

// Enter key on search input
document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                searchProducts();
            }
        });
    }

    const firstProductSelect = document.querySelector('.order-product');
    if (firstProductSelect) {
        firstProductSelect.innerHTML = getProductOptionsHTML();
    }
});

// ===== SCROLL TO SECTION FUNCTION =====
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

// ===== CART FUNCTIONALITY =====
let cartItems = [];

function addToCart(productName, price) {
    cartItems.push({ name: productName, price: price });
    alert(`✅ ${productName} added to order! \n\nPlease scroll down to complete your order.`);
    scrollToSection('contact');
}

// ===== ORDER FORM HANDLING =====
function handleOrderForm(event) {
    // Allow Formspree to handle the submission
    // This is optional - just for showing a message to the user
    const form = event.target;
    updateOrderSummary();

    setTimeout(() => {
        const messageDiv = document.getElementById('order-message');
        if (messageDiv) {
            const name = form.querySelector('input[name="name"]').value;
            messageDiv.innerHTML = `
                <h3>✅ Order Received!</h3>
                <p>Thank you, <strong>${name}</strong>! We've received your order.</p>
                <p>We'll contact you shortly to confirm payment and delivery details.</p>
            `;
            messageDiv.classList.add('success');
            
            // Scroll to message
            messageDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    }, 1000);
}

// ===== SCROLL EFFECT FOR NAVBAR =====
let lastScrollTop = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', function() {
    let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (scrollTop > 50) {
        navbar.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.1)';
    }
    
    lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
});

// ===== PRODUCT CARDS ANIMATION =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe product cards
const productCards = document.querySelectorAll('.product-card');
productCards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});

// Observe step cards
const stepCards = document.querySelectorAll('.step-card');
stepCards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});

// Observe method cards
const methodCards = document.querySelectorAll('.method-card');
methodCards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});

// ===== ACTIVE NAV LINK HIGHLIGHTING =====
window.addEventListener('scroll', function() {
    let current = '';
    
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });
    
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.style.color = 'var(--primary-color)';
        } else {
            link.style.color = 'var(--text-color)';
        }
    });
});

// ===== CONSOLE WELCOME MESSAGE =====
console.log('%c🎯 Welcome to MakeItReal!', 'font-size: 20px; color: #6366f1; font-weight: bold;');
console.log('%cYour premium 3D product marketplace is live! ✨', 'font-size: 14px; color: #6366f1;');
console.log('📧 To enable WhatsApp notifications, update your phone number in the HTML file.');

