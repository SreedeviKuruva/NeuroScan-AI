
document.addEventListener("DOMContentLoaded", function () {

    // ROLE WORKSPACES
    const roleData = {
        doctor: {
            title: "Doctor / Radiologist Workspace",
            description: "Review AI-generated segmentation and visualization. Clinical interpretation remains the responsibility of qualified professionals.",
            features: [
                ["MRI Analysis", "Upload and inspect MRI images."],
                ["Segmentation Review", "View original and predicted overlays."],
                ["Saliency Visualization", "Inspect gradient-based image sensitivity."],
                ["Analysis Reports", "Review available image outputs."],
                ["Clinical Notes", "Record your independent observations outside this prototype."],
                ["Patient Safety", "AI outputs are not a confirmed diagnosis."]
            ]
        },
        researcher: {
            title: "Researcher Workspace",
            description: "Explore model behavior, segmentation outputs and research evaluation.",
            features: [
                ["U-Net Model", "Explore the segmentation architecture."],
                ["Dataset Information", "Review dataset and preprocessing details."],
                ["Dice Score", "Evaluate overlap with reference masks."],
                ["IoU", "Evaluate intersection over union."],
                ["Explainable AI", "Inspect gradient-based saliency maps."],
                ["Research Reports", "Document verified experimental results."]
            ]
        },
        patient: {
            title: "Patient / General User Workspace",
            description: "Explore image outputs in simple language. Discuss medical results with your healthcare professional.",
            features: [
                ["Upload Image", "Select a supported MRI image."],
                ["Original Image", "View the uploaded MRI."],
                ["AI Visualization", "View the segmentation overlay."],
                ["Simple Explanation", "Understand what the visualizations represent."],
                ["Doctor Discussion", "Share results with a qualified doctor."],
                ["Safety Information", "This tool cannot diagnose disease."]
            ]
        },
        student: {
            title: "Medical Student Learning Workspace",
            description: "Learn the fundamentals of MRI imaging and AI segmentation.",
            features: [
                ["MRI Basics", "Understand magnetic resonance imaging."],
                ["U-Net Architecture", "Learn encoder and decoder concepts."],
                ["Image Segmentation", "Understand pixel-level prediction."],
                ["Explainable AI", "Explore saliency visualization."],
                ["Model Evaluation", "Learn Dice and IoU metrics."],
                ["Research Concepts", "Understand validation and testing."]
            ]
        }
    };

    const roleCards = document.querySelectorAll(".role-card");
    const roleDashboard = document.getElementById("roleDashboard");
    const roleTitle = document.getElementById("roleTitle");
    const roleDescription = document.getElementById("roleDescription");
    const roleFeatures = document.getElementById("roleFeatures");
    const changeRole = document.getElementById("changeRole");

    roleCards.forEach(function (card) {
        card.addEventListener("click", function () {
            const role = this.dataset.role;
            const data = roleData[role];

            if (!data) return;

            roleCards.forEach(item => item.classList.remove("selected"));
            this.classList.add("selected");

            roleTitle.textContent = data.title;
            roleDescription.textContent = data.description;

            roleFeatures.innerHTML = "";

            data.features.forEach(function (feature) {
                const item = document.createElement("article");
                item.className = "feature-card";

                const heading = document.createElement("h3");
                heading.textContent = feature[0];

                const paragraph = document.createElement("p");
                paragraph.textContent = feature[1];

                item.append(heading, paragraph);
                roleFeatures.appendChild(item);
            });

            roleDashboard.hidden = false;
            roleDashboard.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        });
    });

    if (changeRole) {
        changeRole.addEventListener("click", function () {
            roleDashboard.hidden = true;
            roleCards.forEach(item => item.classList.remove("selected"));
            document.getElementById("roles").scrollIntoView({
                behavior: "smooth"
            });
        });
    }


    // MRI UPLOAD
    const uploadForm = document.getElementById("uploadForm");
    const mriFile = document.getElementById("mriFile");
    const uploadArea = document.getElementById("uploadArea");
    const previewContainer = document.getElementById("previewContainer");
    const imagePreview = document.getElementById("imagePreview");
    const fileName = document.getElementById("fileName");
    const removeImage = document.getElementById("removeImage");
    const analyzeButton = document.getElementById("analyzeButton");

    const MAX_SIZE = 10 * 1024 * 1024;
    let previewURL = null;

    function validateFile(file) {
        if (!file) {
            alert("Please select an MRI image.");
            return false;
        }

        const allowed = ["image/jpeg", "image/png"];

        if (!allowed.includes(file.type)) {
            alert("Only JPG, JPEG and PNG images are supported.");
            return false;
        }

        if (file.size > MAX_SIZE) {
            alert("Image must be smaller than 10 MB.");
            return false;
        }

        return true;
    }

    function showPreview(file) {
        if (!validateFile(file)) {
            mriFile.value = "";
            return;
        }

        if (previewURL) URL.revokeObjectURL(previewURL);

        previewURL = URL.createObjectURL(file);
        imagePreview.src = previewURL;

        fileName.textContent =
            file.name + " (" + (file.size / 1048576).toFixed(2) + " MB)";

        previewContainer.classList.add("show");
        analyzeButton.disabled = false;
        analyzeButton.textContent = "Analyze MRI Image";
    }

    mriFile.addEventListener("change", function () {
        if (this.files.length) showPreview(this.files[0]);
    });

    removeImage.addEventListener("click", function () {
        mriFile.value = "";
        imagePreview.removeAttribute("src");
        fileName.textContent = "";
        previewContainer.classList.remove("show");

        if (previewURL) {
            URL.revokeObjectURL(previewURL);
            previewURL = null;
        }

        analyzeButton.disabled = false;
        analyzeButton.textContent = "Analyze MRI Image";
    });

    ["dragenter", "dragover"].forEach(function (eventName) {
        uploadArea.addEventListener(eventName, function (event) {
            event.preventDefault();
            uploadArea.classList.add("dragover");
        });
    });

    ["dragleave", "drop"].forEach(function (eventName) {
        uploadArea.addEventListener(eventName, function (event) {
            event.preventDefault();
            uploadArea.classList.remove("dragover");
        });
    });

    uploadArea.addEventListener("drop", function (event) {
        const file = event.dataTransfer.files[0];
        if (!file || !validateFile(file)) return;

        const transfer = new DataTransfer();
        transfer.items.add(file);
        mriFile.files = transfer.files;
        showPreview(file);
    });

    uploadForm.addEventListener("submit", function (event) {
        const file = mriFile.files[0];

        if (!validateFile(file)) {
            event.preventDefault();
            return;
        }

        analyzeButton.disabled = true;
        analyzeButton.textContent = "Analyzing MRI...";
    });


    // SIDEBAR ACTIVE LINKS
    const navLinks = document.querySelectorAll(".nav-link");

    navLinks.forEach(function (link) {
        link.addEventListener("click", function () {
            navLinks.forEach(item => item.classList.remove("active"));
            this.classList.add("active");
        });
    });


    // SCROLL TO RESULTS AFTER A SERVER RESPONSE
    const resultGrid = document.querySelector(".results-grid");

    if (resultGrid) {
        setTimeout(function () {
            document.getElementById("results").scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }, 200);
    }

});
