// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    updateBorderRadius();
});

// Update border radius based on slider values
function updateBorderRadius() {
    // Get values from sliders
    let tl = document.getElementById("tl").value;
    let tr = document.getElementById("tr").value;
    let br = document.getElementById("br").value;
    let bl = document.getElementById("bl").value;
    
    // Get current unit
    let unit = document.getElementById("unitType").value;
    
    // Update display values
    document.getElementById("tlValue").textContent = tl;
    document.getElementById("trValue").textContent = tr;
    document.getElementById("brValue").textContent = br;
    document.getElementById("blValue").textContent = bl;
    
    // Apply border radius to box
    let borderRadius = `${tl}${unit} ${tr}${unit} ${br}${unit} ${bl}${unit}`;
    document.getElementById("box").style.borderRadius = borderRadius;
    
    // Update code display
    document.getElementById("code").textContent = `border-radius: ${borderRadius};`;
    
    // Add pulse animation
    document.getElementById("box").classList.add("pulse");
    setTimeout(() => {
        document.getElementById("box").classList.remove("pulse");
    }, 500);
}

// Change unit type
function changeUnit() {
    let unit = document.getElementById("unitType").value;
    let unitSpans = document.querySelectorAll('.unit');
    
    // Update unit labels
    unitSpans.forEach(span => {
        span.textContent = unit;
    });
    
    // Update border radius with new unit
    updateBorderRadius();
}

// Change shape type
function changeShapeType() {
    let shapeType = document.getElementById("shapeType").value;
    let box = document.getElementById("box");
    
    // Reset all values
    document.getElementById("tl").value = 0;
    document.getElementById("tr").value = 0;
    document.getElementById("br").value = 0;
    document.getElementById("bl").value = 0;
    
    switch(shapeType) {
        case "box":
            // Already set to 0
            break;
        case "circle":
            document.getElementById("tl").value = 50;
            document.getElementById("tr").value = 50;
            document.getElementById("br").value = 50;
            document.getElementById("bl").value = 50;
            document.getElementById("unitType").value = "%";
            changeUnit();
            break;
        case "oval":
            box.style.width = "300px";
            box.style.height = "150px";
            document.getElementById("tl").value = 50;
            document.getElementById("tr").value = 50;
            document.getElementById("br").value = 50;
            document.getElementById("bl").value = 50;
            document.getElementById("unitType").value = "%";
            changeUnit();
            break;
        case "custom":
            // Keep current values
            box.style.width = "200px";
            box.style.height = "200px";
            break;
    }
    
    updateBorderRadius();
}

// Update box color
function updateBoxColor() {
    let color = document.getElementById("boxColor").value;
    document.getElementById("box").style.backgroundColor = color;
}

// Update background color
function updateBackgroundColor() {
    let color = document.getElementById("bgColor").value;
    document.querySelector(".box-container").style.backgroundColor = color;
    document.body.style.backgroundColor = color;
}

// Apply preset values
function applyPreset(preset) {
    let tl = document.getElementById("tl");
    let tr = document.getElementById("tr");
    let br = document.getElementById("br");
    let bl = document.getElementById("bl");
    let unit = document.getElementById("unitType");
    
    // Reset box dimensions
    document.getElementById("box").style.width = "200px";
    document.getElementById("box").style.height = "200px";
    
    switch(preset) {
        case "square":
            tl.value = 0;
            tr.value = 0;
            br.value = 0;
            bl.value = 0;
            unit.value = "px";
            break;
        case "rounded":
            tl.value = 10;
            tr.value = 10;
            br.value = 10;
            bl.value = 10;
            unit.value = "px";
            break;
        case "circle":
            tl.value = 50;
            tr.value = 50;
            br.value = 50;
            bl.value = 50;
            unit.value = "%";
            break;
        case "pill":
            document.getElementById("box").style.width = "300px";
            document.getElementById("box").style.height = "100px";
            tl.value = 50;
            tr.value = 50;
            br.value = 50;
            bl.value = 50;
            unit.value = "%";
            break;
        case "random":
            tl.value = Math.floor(Math.random() * 100);
            tr.value = Math.floor(Math.random() * 100);
            br.value = Math.floor(Math.random() * 100);
            bl.value = Math.floor(Math.random() * 100);
            unit.value = "px";
            break;
    }
    
    changeUnit();
    updateBorderRadius();
}

// Copy CSS code to clipboard
function copyCode() {
    let copyText = document.getElementById("code").textContent;
    navigator.clipboard.writeText(copyText).then(() => {
        // Visual feedback
        let copyBtn = document.querySelector(".copy-btn");
        let originalText = copyBtn.textContent;
        copyBtn.textContent = "Copied!";
        copyBtn.classList.add("copied");
        
        setTimeout(() => {
            copyBtn.textContent = originalText;
            copyBtn.classList.remove("copied");
        }, 2000);
    }).catch(err => {
        console.error('Failed to copy: ', err);
        alert("Failed to copy to clipboard");
    });
}

// Reset all values
function resetValues() {
    document.getElementById("tl").value = 0;
    document.getElementById("tr").value = 0;
    document.getElementById("br").value = 0;
    document.getElementById("bl").value = 0;
    document.getElementById("unitType").value = "px";
    document.getElementById("boxColor").value = "#ffe054";
    document.getElementById("bgColor").value = "#6366ff";
    document.getElementById("shapeType").value = "box";
    document.getElementById("box").style.width = "200px";
    document.getElementById("box").style.height = "200px";
    
    changeUnit();
    updateBoxColor();
    updateBackgroundColor();
    updateBorderRadius();
}