/// <reference types="@figma/plugin-typings" />
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
// code.ts - Main plugin logic that runs in Figma's sandbox
// ============================================================================
// CHECKLIST DATA - MANUALLY REPLACE THIS SECTION WITH YOUR FULL JSON DATA
// Copy your complete checklists.json content and paste it here between the {}
// ============================================================================
// Note: You need to manually copy the contents of checklists.json here
const checklistData = {
    "sections": [
        {
            "id": "informational_content",
            "name": "1. Informational Content",
            "icon": "📄",
            "subsections": ["Comprehension", "Interaction", "Spatial Design"],
            "items": [
                {
                    "id": "info-001",
                    "title": "Color Contrast",
                    "wcagCode": "WCAG 2.1 - 1.4.3",
                    "tags": ["Comprehension", "Visual"],
                    "description": "Text must have sufficient contrast against its background.",
                    "goal": "Users can read text easily regardless of visual ability",
                    "whatToDo": "Ensure minimum 4.5:1 contrast ratio for normal text and 3:1 for large text",
                    "whyImportant": "Helps users with low vision, color blindness, or viewing in bright sunlight",
                    "subsection": "Comprehension"
                },
                {
                    "id": "info-002",
                    "title": "Alternative Text",
                    "wcagCode": "WCAG 2.1 - 1.1.1",
                    "tags": ["Comprehension", "Screen Reader"],
                    "description": "All images must have appropriate alternative text.",
                    "goal": "Screen reader users understand image content",
                    "whatToDo": "Provide descriptive alt text that conveys the same information",
                    "whyImportant": "Essential for blind users to access visual information",
                    "subsection": "Comprehension"
                },
                {
                    "id": "info-003",
                    "title": "Clear Language",
                    "wcagCode": "WCAG 2.1 - 3.1.5",
                    "tags": ["Comprehension", "Clarity"],
                    "description": "Content should use clear and simple language.",
                    "goal": "All users can understand the content easily",
                    "whatToDo": "Use plain language, short sentences, and familiar terms",
                    "whyImportant": "Helps users with cognitive disabilities and non-native speakers",
                    "subsection": "Comprehension"
                },
                {
                    "id": "info-004",
                    "title": "Visual Hierarchy",
                    "wcagCode": "WCAG 2.1 - 1.3.1",
                    "tags": ["Spatial Design", "Structure"],
                    "description": "Content should have clear visual hierarchy.",
                    "goal": "Users understand content structure and relationships",
                    "whatToDo": "Use headings, spacing, and sizing to create clear hierarchy",
                    "whyImportant": "Helps all users scan and understand content quickly",
                    "subsection": "Spatial Design"
                },
                {
                    "id": "info-005",
                    "title": "Interactive Elements",
                    "wcagCode": "WCAG 2.1 - 2.4.7",
                    "tags": ["Interaction", "Focus"],
                    "description": "Interactive elements must be clearly identifiable.",
                    "goal": "Users can identify what is clickable or interactive",
                    "whatToDo": "Use clear visual indicators for interactive elements",
                    "whyImportant": "Prevents confusion about what can be interacted with",
                    "subsection": "Interaction"
                }
            ]
        },
        {
            "id": "navigation",
            "name": "2. Navigation",
            "icon": "🧭",
            "subsections": ["Interaction", "Comprehension", "Spatial Design"],
            "items": [
                {
                    "id": "nav-001",
                    "title": "Keyboard Navigation",
                    "wcagCode": "WCAG 2.1 - 2.1.1",
                    "tags": ["Keyboard", "Interaction"],
                    "description": "All functionality must be available via keyboard.",
                    "goal": "Keyboard-only users can navigate the entire interface",
                    "whatToDo": "Ensure all interactive elements are keyboard accessible",
                    "whyImportant": "Essential for users who cannot use a mouse",
                    "subsection": "Interaction"
                },
                {
                    "id": "nav-002",
                    "title": "Focus Indicators",
                    "wcagCode": "WCAG 2.1 - 2.4.7",
                    "tags": ["Keyboard", "Visual"],
                    "description": "Interactive elements must have visible focus indicators.",
                    "goal": "Keyboard users know which element currently has focus",
                    "whatToDo": "Provide clear visual indication when elements receive keyboard focus",
                    "whyImportant": "Essential for keyboard-only users to navigate",
                    "subsection": "Interaction"
                },
                {
                    "id": "nav-003",
                    "title": "Consistent Navigation",
                    "wcagCode": "WCAG 2.1 - 3.2.3",
                    "tags": ["Predictability", "Structure"],
                    "description": "Navigation elements should appear in consistent locations.",
                    "goal": "Users can predict where navigation will be",
                    "whatToDo": "Keep navigation menus in consistent positions",
                    "whyImportant": "Reduces cognitive load for all users",
                    "subsection": "Spatial Design"
                },
                {
                    "id": "nav-004",
                    "title": "Clear Link Purpose",
                    "wcagCode": "WCAG 2.1 - 2.4.4",
                    "tags": ["Links", "Comprehension"],
                    "description": "The purpose of each link should be clear from context.",
                    "goal": "Users understand where links will take them",
                    "whatToDo": "Use descriptive link text instead of generic phrases",
                    "whyImportant": "Helps screen reader users who navigate by links",
                    "subsection": "Comprehension"
                },
                {
                    "id": "nav-005",
                    "title": "Focus Order",
                    "wcagCode": "WCAG 2.1 - 2.4.3",
                    "tags": ["Keyboard", "Logic"],
                    "description": "Focus order should follow a logical sequence.",
                    "goal": "Keyboard navigation is predictable",
                    "whatToDo": "Ensure tab order follows visual layout",
                    "whyImportant": "Prevents confusion for keyboard users",
                    "subsection": "Spatial Design"
                }
            ]
        },
        {
            "id": "user_input",
            "name": "3. User Input",
            "icon": "📝",
            "subsections": ["Interaction", "Error Handling", "Comprehension"],
            "items": [
                {
                    "id": "input-001",
                    "title": "Form Labels",
                    "wcagCode": "WCAG 2.1 - 3.3.2",
                    "tags": ["Forms", "Labels"],
                    "description": "All form inputs must have clear labels.",
                    "goal": "Users understand what each input is for",
                    "whatToDo": "Provide visible labels for all form fields",
                    "whyImportant": "Essential for screen reader users and clarity",
                    "subsection": "Comprehension"
                },
                {
                    "id": "input-002",
                    "title": "Error Identification",
                    "wcagCode": "WCAG 2.1 - 3.3.1",
                    "tags": ["Errors", "Feedback"],
                    "description": "Form errors must be clearly identified.",
                    "goal": "Users know what went wrong and where",
                    "whatToDo": "Provide clear error messages near the relevant field",
                    "whyImportant": "Helps users correct mistakes efficiently",
                    "subsection": "Error Handling"
                },
                {
                    "id": "input-003",
                    "title": "Error Suggestions",
                    "wcagCode": "WCAG 2.1 - 3.3.3",
                    "tags": ["Errors", "Help"],
                    "description": "Provide suggestions for fixing errors.",
                    "goal": "Users can easily correct their mistakes",
                    "whatToDo": "Offer specific guidance on how to fix errors",
                    "whyImportant": "Reduces frustration and improves success rates",
                    "subsection": "Error Handling"
                },
                {
                    "id": "input-004",
                    "title": "Touch Target Size",
                    "wcagCode": "WCAG 2.1 - 2.5.5",
                    "tags": ["Mobile", "Motor"],
                    "description": "Interactive elements must be large enough to tap.",
                    "goal": "Users can accurately select controls",
                    "whatToDo": "Ensure touch targets are at least 44x44 pixels",
                    "whyImportant": "Helps users with motor impairments",
                    "subsection": "Interaction"
                },
                {
                    "id": "input-005",
                    "title": "Input Purpose",
                    "wcagCode": "WCAG 2.1 - 1.3.5",
                    "tags": ["Forms", "Autocomplete"],
                    "description": "Identify the purpose of form inputs.",
                    "goal": "Browsers can autofill forms accurately",
                    "whatToDo": "Use autocomplete attributes on form fields",
                    "whyImportant": "Helps users fill forms faster",
                    "subsection": "Interaction"
                }
            ]
        },
        {
            "id": "ai_interactions",
            "name": "4. AI Interactions",
            "icon": "🤖",
            "subsections": ["Comprehension", "Decision Making", "Memory"],
            "items": [
                {
                    "id": "ai-001",
                    "title": "AI Response Clarity",
                    "wcagCode": "WCAG 2.1 - 3.1.5",
                    "tags": ["AI", "Comprehension"],
                    "description": "AI-generated responses must be clear and understandable.",
                    "goal": "Users can understand AI outputs easily",
                    "whatToDo": "Ensure AI uses plain language and avoids jargon",
                    "whyImportant": "Helps users with cognitive disabilities understand AI",
                    "subsection": "Comprehension"
                },
                {
                    "id": "ai-002",
                    "title": "Decision Transparency",
                    "wcagCode": "WCAG 2.1 - 3.3.2",
                    "tags": ["AI", "Transparency"],
                    "description": "AI decisions should be explainable to users.",
                    "goal": "Users understand why AI made certain decisions",
                    "whatToDo": "Provide explanations for AI recommendations",
                    "whyImportant": "Builds trust and helps users make informed choices",
                    "subsection": "Decision Making"
                },
                {
                    "id": "ai-003",
                    "title": "Context Retention",
                    "wcagCode": "WCAG 2.1 - 3.3.4",
                    "tags": ["AI", "Memory"],
                    "description": "AI should remember conversation context.",
                    "goal": "Users don't need to repeat information",
                    "whatToDo": "Maintain context across conversation turns",
                    "whyImportant": "Reduces cognitive load for all users",
                    "subsection": "Memory"
                },
                {
                    "id": "ai-004",
                    "title": "Error Recovery",
                    "wcagCode": "WCAG 2.1 - 3.3.3",
                    "tags": ["AI", "Errors"],
                    "description": "AI should help users recover from mistakes.",
                    "goal": "Users can easily correct misunderstood inputs",
                    "whatToDo": "Provide suggestions when AI doesn't understand",
                    "whyImportant": "Improves user experience and reduces frustration",
                    "subsection": "Decision Making"
                },
                {
                    "id": "ai-005",
                    "title": "Confidence Indicators",
                    "wcagCode": "WCAG 2.1 - 3.3.1",
                    "tags": ["AI", "Transparency"],
                    "description": "AI should indicate confidence in responses.",
                    "goal": "Users know when to verify AI information",
                    "whatToDo": "Show confidence levels or uncertainties",
                    "whyImportant": "Helps users make informed decisions",
                    "subsection": "Decision Making"
                }
            ]
        },
        {
            "id": "data_manipulation",
            "name": "5. Data Manipulation",
            "icon": "🔄",
            "subsections": ["Interaction", "Error Handling", "Decision Making"],
            "items": [
                {
                    "id": "data-001",
                    "title": "Undo Actions",
                    "wcagCode": "WCAG 2.1 - 3.3.4",
                    "tags": ["Data", "Safety"],
                    "description": "Users should be able to undo data changes.",
                    "goal": "Users can recover from mistakes",
                    "whatToDo": "Provide undo functionality for destructive actions",
                    "whyImportant": "Prevents accidental data loss",
                    "subsection": "Interaction"
                },
                {
                    "id": "data-002",
                    "title": "Confirmation Dialogs",
                    "wcagCode": "WCAG 2.1 - 3.3.6",
                    "tags": ["Data", "Prevention"],
                    "description": "Critical actions should require confirmation.",
                    "goal": "Prevent accidental data deletion or changes",
                    "whatToDo": "Show confirmation dialog for destructive actions",
                    "whyImportant": "Protects users from costly mistakes",
                    "subsection": "Error Handling"
                },
                {
                    "id": "data-003",
                    "title": "Data Validation",
                    "wcagCode": "WCAG 2.1 - 3.3.1",
                    "tags": ["Data", "Accuracy"],
                    "description": "Validate data before processing.",
                    "goal": "Ensure data accuracy and integrity",
                    "whatToDo": "Provide real-time validation feedback",
                    "whyImportant": "Helps users enter correct information",
                    "subsection": "Error Handling"
                },
                {
                    "id": "data-004",
                    "title": "Batch Operations",
                    "wcagCode": "WCAG 2.1 - 2.2.1",
                    "tags": ["Data", "Efficiency"],
                    "description": "Allow users to perform actions on multiple items.",
                    "goal": "Reduce time and effort for repetitive tasks",
                    "whatToDo": "Provide bulk selection and action options",
                    "whyImportant": "Improves efficiency for all users",
                    "subsection": "Decision Making"
                },
                {
                    "id": "data-005",
                    "title": "Export Options",
                    "wcagCode": "WCAG 2.1 - 1.3.1",
                    "tags": ["Data", "Accessibility"],
                    "description": "Provide multiple data export formats.",
                    "goal": "Users can access data in their preferred format",
                    "whatToDo": "Offer CSV, JSON, PDF export options",
                    "whyImportant": "Ensures data portability and accessibility",
                    "subsection": "Interaction"
                }
            ]
        },
        {
            "id": "system_feedback",
            "name": "6. System Feedback",
            "icon": "💬",
            "subsections": ["Comprehension", "Error Handling", "Memory"],
            "items": [
                {
                    "id": "feedback-001",
                    "title": "Loading Indicators",
                    "wcagCode": "WCAG 2.1 - 4.1.3",
                    "tags": ["Feedback", "Status"],
                    "description": "Show loading states for async operations.",
                    "goal": "Users know the system is working",
                    "whatToDo": "Display spinners or progress bars",
                    "whyImportant": "Prevents confusion and repeated actions",
                    "subsection": "Comprehension"
                },
                {
                    "id": "feedback-002",
                    "title": "Success Messages",
                    "wcagCode": "WCAG 2.1 - 3.3.1",
                    "tags": ["Feedback", "Confirmation"],
                    "description": "Confirm successful actions to users.",
                    "goal": "Users know their action completed",
                    "whatToDo": "Show clear success notifications",
                    "whyImportant": "Provides closure and confidence",
                    "subsection": "Comprehension"
                },
                {
                    "id": "feedback-003",
                    "title": "Error Messages",
                    "wcagCode": "WCAG 2.1 - 3.3.1",
                    "tags": ["Feedback", "Errors"],
                    "description": "Provide clear, actionable error messages.",
                    "goal": "Users understand what went wrong",
                    "whatToDo": "Explain the error and how to fix it",
                    "whyImportant": "Helps users resolve issues quickly",
                    "subsection": "Error Handling"
                },
                {
                    "id": "feedback-004",
                    "title": "Progress Tracking",
                    "wcagCode": "WCAG 2.1 - 2.2.1",
                    "tags": ["Feedback", "Progress"],
                    "description": "Show progress for multi-step processes.",
                    "goal": "Users know where they are in the process",
                    "whatToDo": "Display step indicators or progress bars",
                    "whyImportant": "Reduces anxiety and abandonment",
                    "subsection": "Memory"
                },
                {
                    "id": "feedback-005",
                    "title": "System Status",
                    "wcagCode": "WCAG 2.1 - 4.1.3",
                    "tags": ["Feedback", "Transparency"],
                    "description": "Keep users informed of system status.",
                    "goal": "Users understand what the system is doing",
                    "whatToDo": "Provide clear status updates",
                    "whyImportant": "Builds trust and prevents confusion",
                    "subsection": "Comprehension"
                }
            ]
        }
    ]
};
// FIX 1: Helper function to generate page-specific storage key
function getStorageKey(sectionId) {
    const pageId = figma.currentPage.id;
    return `a11y-violations-${pageId}-${sectionId}`;
}
const GLOBAL_COUNTER_KEY = "a11y-global-counter";
figma.showUI(__html__, { width: 400, height: 600, themeColors: true });
// Send initial data to UI
figma.ui.postMessage({
    type: "init",
    data: checklistData,
});
// Message handler
figma.ui.onmessage = (msg) => __awaiter(this, void 0, void 0, function* () {
    if (msg.type === "get-checklist-data") {
        figma.ui.postMessage({
            type: "init",
            data: checklistData,
        });
    }
    if (msg.type === "create-violation") {
        yield createViolation(msg.data);
    }
    if (msg.type === "load-violations") {
        yield loadViolations(msg.sectionId);
    }
    if (msg.type === "check-selection") {
        handleSelectionCheck();
    }
    if (msg.type === "zoom-to-violation") {
        zoomToViolation(msg.violationNumber);
    }
    if (msg.type === "delete-violation") {
        yield deleteViolation(msg.sectionId, msg.violationId, msg.violationNumber);
    }
    if (msg.type === "edit-violation") {
        yield loadViolationForEdit(msg.sectionId, msg.violationId);
    }
    if (msg.type === "update-violation") {
        yield updateViolation(msg.sectionId, msg.data);
    }
    if (msg.type === "toggle-violation-visibility") {
        yield toggleViolationVisibility(msg.sectionId, msg.violationId, msg.violationNumber);
    }
    if (msg.type === "toggle-severity-visibility") {
        yield toggleSeverityVisibility(msg.sectionId, msg.severity);
    }
    if (msg.type === "load-all-violations") {
        yield loadAllViolations();
    }
});
// Check selection on startup and when selection changes
figma.on("selectionchange", handleSelectionCheck);
// FIX 2: Listen for page changes to reload violations
figma.on("currentpagechange", handlePageChange);
function handlePageChange() {
    // Notify UI that page has changed so it can reload violations
    figma.ui.postMessage({
        type: "page-changed",
    });
}
// FIX 2: Listen for page changes to reload violations for the new page
figma.on("currentpagechange", () => {
    figma.ui.postMessage({
        type: "page-changed",
    });
});
function handleSelectionCheck() {
    const selection = figma.currentPage.selection;
    // Check if single frame is selected (for Add Violation page)
    if (selection.length === 1 && selection[0].type === "FRAME") {
        figma.ui.postMessage({
            type: "selection-changed",
            hasSelection: true,
            nodeName: selection[0].name,
        });
    }
    else {
        figma.ui.postMessage({
            type: "selection-changed",
            hasSelection: false,
        });
    }
    // FIX 4: Check if user clicked on a violation group
    if (selection.length === 1) {
        const selectedNode = selection[0];
        // Check if this is a violation frame group
        if (selectedNode.name.startsWith('A11y Violation Frame #')) {
            const violationNumber = selectedNode.name.replace('A11y Violation Frame #', '');
            figma.ui.postMessage({
                type: "violation-frame-selected",
                violationNumber: violationNumber,
            });
        }
    }
}
function getNextViolationNumber(sectionId) {
    return __awaiter(this, void 0, void 0, function* () {
        // Get section number from section name
        const section = checklistData.sections.find(s => s.id === sectionId);
        const sectionNumber = (section === null || section === void 0 ? void 0 : section.name.split('.')[0]) || '1';
        const storageKey = getStorageKey(sectionId);
        const existingData = yield figma.clientStorage.getAsync(storageKey);
        const violations = existingData ? JSON.parse(existingData) : [];
        if (violations.length === 0) {
            return `${sectionNumber}.1`;
        }
        // Extract the violation part (after the dot) and find the highest
        const violationNumbers = violations.map(v => {
            const parts = v.number.split('.');
            return parseInt(parts[1] || '0');
        });
        const maxViolationNumber = Math.max(...violationNumbers);
        return `${sectionNumber}.${maxViolationNumber + 1}`;
    });
}
function createViolation(data) {
    return __awaiter(this, void 0, void 0, function* () {
        const selection = figma.currentPage.selection;
        if (selection.length !== 1 || selection[0].type !== "FRAME") {
            figma.notify("Please select a frame first");
            return;
        }
        const selectedFrame = selection[0];
        const violationNumber = yield getNextViolationNumber(data.sectionId);
        // Create violation object
        const violation = {
            id: `violation-${Date.now()}`,
            number: violationNumber,
            checklistTitle: data.checklistTitle,
            subsection: data.subsection, // FIX 5: Store subsection
            severity: data.severity,
            comments: data.comments,
            resolution: data.resolution, // FIX 6: Optional - can be empty
            frameId: selectedFrame.id,
            frameName: selectedFrame.name,
            visible: true,
            timestamp: Date.now(),
        };
        // Save to storage
        yield saveViolation(data.sectionId, violation);
        // FIX 5: Apply severity-based styling to the selected frame
        const severityColors = {
            critical: { r: 0.5, g: 0.11, b: 0.11 },
            high: { r: 0.86, g: 0.15, b: 0.15 },
            medium: { r: 0.92, g: 0.70, b: 0.03 },
            low: { r: 0.09, g: 0.64, b: 0.29 },
        };
        const severityColor = severityColors[data.severity.toLowerCase()] || { r: 0, g: 0, b: 0 };
        // Set frame fill with 10% opacity
        selectedFrame.fills = [
            {
                type: "SOLID",
                color: severityColor,
                opacity: 0.1
            }
        ];
        // Set frame border with full color
        selectedFrame.strokes = [
            {
                type: "SOLID",
                color: severityColor
            }
        ];
        selectedFrame.strokeWeight = 2;
        // Create tag
        const tag = yield createViolationTag(violationNumber, data.severity);
        tag.x = selectedFrame.x;
        tag.y = selectedFrame.y - 50;
        // Group tag with frame
        const group = figma.group([tag, selectedFrame], figma.currentPage);
        group.name = `A11y Violation Frame #${violationNumber}`;
        // Create or update annotation frame
        yield createOrUpdateAnnotationFrame(data.sectionName, data.sectionId, violation, data.severity, data.comments);
        figma.notify(`✓ Violation #${violationNumber} marked successfully`);
        figma.ui.postMessage({
            type: "violation-created",
            success: true,
        });
    });
}
function createViolationTag(number, severity) {
    return __awaiter(this, void 0, void 0, function* () {
        const severityColors = {
            critical: { r: 0.5, g: 0.11, b: 0.11 },
            high: { r: 0.86, g: 0.15, b: 0.15 },
            medium: { r: 0.92, g: 0.70, b: 0.03 },
            low: { r: 0.09, g: 0.64, b: 0.29 },
        };
        const tag = figma.createFrame();
        tag.name = `A11y Tag #${number}`;
        tag.resize(80, 40); // Slightly wider to accommodate section numbers
        tag.cornerRadius = 8;
        tag.fills = [
            {
                type: "SOLID",
                color: severityColors[severity.toLowerCase()] || { r: 0, g: 0, b: 0 },
            },
        ];
        const text = figma.createText();
        yield figma.loadFontAsync({ family: "Inter", style: "Bold" });
        text.fontName = { family: "Inter", style: "Bold" };
        text.fontSize = 20; // Slightly smaller to fit section numbers
        text.characters = `#${number}`;
        text.fills = [{ type: "SOLID", color: { r: 1, g: 1, b: 1 } }];
        text.x = (tag.width - text.width) / 2;
        text.y = (tag.height - text.height) / 2;
        tag.appendChild(text);
        return tag;
    });
}
function createOrUpdateAnnotationFrame(sectionName, sectionId, violation, severity, comments) {
    return __awaiter(this, void 0, void 0, function* () {
        // NEW: Changed annotation frame name to just section name
        const annotationName = `A11y ${sectionName}`;
        let annotationFrame = figma.currentPage.findOne((node) => node.type === "FRAME" && node.name === annotationName);
        if (!annotationFrame) {
            annotationFrame = figma.createFrame();
            annotationFrame.name = annotationName;
            annotationFrame.x = figma.viewport.center.x + 500;
            annotationFrame.y = figma.viewport.center.y - 300;
            annotationFrame.layoutMode = "VERTICAL";
            annotationFrame.itemSpacing = 16;
            annotationFrame.paddingTop = 24;
            annotationFrame.paddingRight = 24;
            annotationFrame.paddingBottom = 24;
            annotationFrame.paddingLeft = 24;
            annotationFrame.primaryAxisSizingMode = "AUTO";
            annotationFrame.counterAxisSizingMode = "FIXED";
            annotationFrame.resize(400, 100);
            annotationFrame.fills = [{ type: "SOLID", color: { r: 0.98, g: 0.98, b: 0.98 } }];
            annotationFrame.strokes = [{ type: "SOLID", color: { r: 0.8, g: 0.8, b: 0.8 } }];
            annotationFrame.strokeWeight = 2;
            annotationFrame.cornerRadius = 12;
            // Create header with just section name
            const header = figma.createText();
            yield figma.loadFontAsync({ family: "Inter", style: "Bold" });
            header.fontName = { family: "Inter", style: "Bold" };
            header.fontSize = 20;
            header.characters = sectionName; // Just section name, no "Violations"
            header.fills = [{ type: "SOLID", color: { r: 0, g: 0, b: 0 } }];
            header.layoutAlign = "STRETCH";
            header.textAutoResize = "HEIGHT";
            annotationFrame.appendChild(header);
            // NEW: Create counter row with severity badges
            yield createSeverityCounterRow(annotationFrame, sectionId);
        }
        else {
            // Update existing counter row
            yield updateSeverityCounterRow(annotationFrame, sectionId);
        }
        // Add violation card
        yield addViolationCard(annotationFrame, violation, severity, comments);
    });
}
// NEW: Create severity counter row
function createSeverityCounterRow(frame, sectionId) {
    return __awaiter(this, void 0, void 0, function* () {
        const counterRow = figma.createFrame();
        counterRow.name = "Severity Counter Row";
        counterRow.layoutMode = "HORIZONTAL";
        counterRow.itemSpacing = 8;
        counterRow.primaryAxisSizingMode = "AUTO";
        counterRow.counterAxisSizingMode = "AUTO";
        counterRow.fills = [];
        counterRow.layoutAlign = "STRETCH";
        // Get current violations
        const storageKey = getStorageKey(sectionId);
        const existingData = yield figma.clientStorage.getAsync(storageKey);
        const violations = existingData ? JSON.parse(existingData) : [];
        // Count by severity (only visible violations)
        const counts = {
            critical: violations.filter(v => v.severity.toLowerCase() === 'critical' && v.visible !== false).length,
            high: violations.filter(v => v.severity.toLowerCase() === 'high' && v.visible !== false).length,
            medium: violations.filter(v => v.severity.toLowerCase() === 'medium' && v.visible !== false).length,
            low: violations.filter(v => v.severity.toLowerCase() === 'low' && v.visible !== false).length,
        };
        const severityColors = {
            critical: { r: 0.5, g: 0.11, b: 0.11 },
            high: { r: 0.86, g: 0.15, b: 0.15 },
            medium: { r: 0.92, g: 0.70, b: 0.03 },
            low: { r: 0.09, g: 0.64, b: 0.29 },
        };
        // Create badges for each severity (only if count > 0)
        for (const [severity, count] of Object.entries(counts)) {
            if (count > 0) {
                const badge = figma.createFrame();
                badge.name = `${severity}-count`;
                badge.layoutMode = "HORIZONTAL";
                badge.primaryAxisSizingMode = "AUTO";
                badge.counterAxisSizingMode = "AUTO";
                badge.paddingTop = 6;
                badge.paddingRight = 12;
                badge.paddingBottom = 6;
                badge.paddingLeft = 12;
                badge.cornerRadius = 4;
                badge.fills = [{ type: "SOLID", color: severityColors[severity] }];
                const text = figma.createText();
                yield figma.loadFontAsync({ family: "Inter", style: "Bold" });
                text.fontName = { family: "Inter", style: "Bold" };
                text.fontSize = 14;
                text.characters = count.toString();
                text.fills = [{ type: "SOLID", color: { r: 1, g: 1, b: 1 } }];
                text.textAutoResize = "WIDTH_AND_HEIGHT";
                badge.appendChild(text);
                counterRow.appendChild(badge);
            }
        }
        frame.appendChild(counterRow);
    });
}
// NEW: Update severity counter row
function updateSeverityCounterRow(frame, sectionId) {
    return __awaiter(this, void 0, void 0, function* () {
        // Find and remove old counter row
        const oldCounterRow = frame.findOne(node => node.name === "Severity Counter Row");
        if (oldCounterRow) {
            oldCounterRow.remove();
        }
        // Create new counter row as second child (after header)
        const header = frame.children[0];
        yield createSeverityCounterRow(frame, sectionId);
        // Move counter row to be second child
        const newCounterRow = frame.children[frame.children.length - 1];
        if (newCounterRow && header) {
            frame.insertChild(1, newCounterRow);
        }
    });
}
function addViolationCard(frame, violation, severity, comments) {
    return __awaiter(this, void 0, void 0, function* () {
        const severityColors = {
            critical: { r: 0.5, g: 0.11, b: 0.11 },
            high: { r: 0.86, g: 0.15, b: 0.15 },
            medium: { r: 0.92, g: 0.70, b: 0.03 },
            low: { r: 0.09, g: 0.64, b: 0.29 },
        };
        // Create card-style entry frame matching plugin UI
        const entryCard = figma.createFrame();
        entryCard.name = `Violation #${violation.number}`;
        entryCard.layoutMode = "VERTICAL";
        entryCard.itemSpacing = 8;
        entryCard.paddingTop = 16;
        entryCard.paddingRight = 16;
        entryCard.paddingBottom = 16;
        entryCard.paddingLeft = 16;
        entryCard.primaryAxisSizingMode = "AUTO";
        entryCard.counterAxisSizingMode = "FIXED";
        entryCard.layoutAlign = "STRETCH";
        entryCard.fills = [{ type: "SOLID", color: { r: 1, g: 1, b: 1 } }];
        entryCard.cornerRadius = 8;
        entryCard.strokes = [{ type: "SOLID", color: { r: 0.9, g: 0.9, b: 0.9 } }];
        entryCard.strokeWeight = 1;
        // NEW: Set visibility based on violation.visible property
        if (violation.visible === false) {
            entryCard.visible = false;
        }
        // Title with number
        const titleText = figma.createText();
        yield figma.loadFontAsync({ family: "Inter", style: "Bold" });
        titleText.fontName = { family: "Inter", style: "Bold" };
        titleText.fontSize = 15;
        titleText.characters = `#${violation.number} ${violation.checklistTitle || violation.title}`;
        titleText.fills = [{ type: "SOLID", color: { r: 0, g: 0, b: 0 } }];
        titleText.layoutAlign = "STRETCH";
        titleText.textAutoResize = "HEIGHT";
        entryCard.appendChild(titleText);
        // FIX: Create badges container for severity and subsection
        const badgesContainer = figma.createFrame();
        badgesContainer.name = "Badges Container";
        badgesContainer.layoutMode = "HORIZONTAL";
        badgesContainer.itemSpacing = 6;
        badgesContainer.primaryAxisSizingMode = "AUTO";
        badgesContainer.counterAxisSizingMode = "AUTO";
        badgesContainer.fills = [];
        // Severity badge with background color
        const severityBadge = figma.createFrame();
        severityBadge.name = "Severity Badge";
        severityBadge.layoutMode = "HORIZONTAL";
        severityBadge.primaryAxisSizingMode = "AUTO";
        severityBadge.counterAxisSizingMode = "AUTO";
        severityBadge.paddingTop = 4;
        severityBadge.paddingRight = 10;
        severityBadge.paddingBottom = 4;
        severityBadge.paddingLeft = 10;
        severityBadge.cornerRadius = 4;
        const severityColor = severityColors[violation.severity.toLowerCase()] || { r: 0, g: 0, b: 0 };
        severityBadge.fills = [{ type: "SOLID", color: severityColor }];
        const severityText = figma.createText();
        yield figma.loadFontAsync({ family: "Inter", style: "Medium" });
        severityText.fontName = { family: "Inter", style: "Medium" };
        severityText.fontSize = 11;
        severityText.characters = violation.severity.toUpperCase();
        severityText.fills = [{ type: "SOLID", color: { r: 1, g: 1, b: 1 } }];
        severityText.textAutoResize = "WIDTH_AND_HEIGHT";
        severityBadge.appendChild(severityText);
        badgesContainer.appendChild(severityBadge);
        // FIX: Add subsection badge if it exists
        if (violation.subsection) {
            const subsectionBadge = figma.createFrame();
            subsectionBadge.name = "Subsection Badge";
            subsectionBadge.layoutMode = "HORIZONTAL";
            subsectionBadge.primaryAxisSizingMode = "AUTO";
            subsectionBadge.counterAxisSizingMode = "AUTO";
            subsectionBadge.paddingTop = 4;
            subsectionBadge.paddingRight = 10;
            subsectionBadge.paddingBottom = 4;
            subsectionBadge.paddingLeft = 10;
            subsectionBadge.cornerRadius = 4;
            subsectionBadge.fills = [{ type: "SOLID", color: { r: 0.9, g: 0.95, b: 1 } }]; // Light blue background
            const subsectionText = figma.createText();
            yield figma.loadFontAsync({ family: "Inter", style: "Medium" });
            subsectionText.fontName = { family: "Inter", style: "Medium" };
            subsectionText.fontSize = 11;
            subsectionText.characters = `🏷️ ${violation.subsection}`;
            subsectionText.fills = [{ type: "SOLID", color: { r: 0, g: 0.4, b: 0.8 } }]; // Blue text
            subsectionText.textAutoResize = "WIDTH_AND_HEIGHT";
            subsectionBadge.appendChild(subsectionText);
            badgesContainer.appendChild(subsectionBadge);
        }
        entryCard.appendChild(badgesContainer);
        // Comments
        const commentsText = figma.createText();
        yield figma.loadFontAsync({ family: "Inter", style: "Regular" });
        commentsText.fontName = { family: "Inter", style: "Regular" };
        commentsText.fontSize = 13;
        commentsText.characters = violation.comments;
        commentsText.fills = [{ type: "SOLID", color: { r: 0.4, g: 0.4, b: 0.4 } }];
        commentsText.layoutAlign = "STRETCH";
        commentsText.textAutoResize = "HEIGHT";
        commentsText.lineHeight = { value: 150, unit: "PERCENT" };
        entryCard.appendChild(commentsText);
        // FIX: Add resolution if it exists
        if (violation.resolution && violation.resolution.trim()) {
            const resolutionText = figma.createText();
            yield figma.loadFontAsync({ family: "Inter", style: "Medium" });
            resolutionText.fontName = { family: "Inter", style: "Medium" };
            resolutionText.fontSize = 13;
            resolutionText.characters = `📝 Resolution: ${violation.resolution}`;
            resolutionText.fills = [{ type: "SOLID", color: { r: 0.23, g: 0.51, b: 0.96 } }]; // Blue color
            resolutionText.layoutAlign = "STRETCH";
            resolutionText.textAutoResize = "HEIGHT";
            resolutionText.lineHeight = { value: 150, unit: "PERCENT" };
            entryCard.appendChild(resolutionText);
        }
        frame.appendChild(entryCard);
    });
}
function saveViolation(sectionId, violation) {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            const storageKey = getStorageKey(sectionId);
            const existingData = yield figma.clientStorage.getAsync(storageKey);
            const violations = existingData ? JSON.parse(existingData) : [];
            violations.push(violation);
            yield figma.clientStorage.setAsync(storageKey, JSON.stringify(violations));
        }
        catch (error) {
            console.error("Error saving violation:", error);
        }
    });
}
function loadViolations(sectionId) {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            const storageKey = getStorageKey(sectionId);
            const data = yield figma.clientStorage.getAsync(storageKey);
            const violations = data ? JSON.parse(data) : [];
            figma.ui.postMessage({
                type: "violations-loaded",
                violations,
            });
        }
        catch (error) {
            console.error("Error loading violations:", error);
            figma.ui.postMessage({
                type: "violations-loaded",
                violations: [],
            });
        }
    });
}
function zoomToViolation(violationNumber) {
    // Find the grouped frame with the violation
    const violationGroup = figma.currentPage.findOne(node => node.name === `A11y Violation Frame #${violationNumber}`);
    if (violationGroup) {
        figma.viewport.scrollAndZoomIntoView([violationGroup]);
        figma.currentPage.selection = [violationGroup];
        figma.notify(`Zoomed to violation #${violationNumber}`);
    }
    else {
        figma.notify("Could not find violation frame");
    }
}
function deleteViolation(sectionId, violationId, violationNumber) {
    return __awaiter(this, void 0, void 0, function* () {
        var _a;
        try {
            // Remove from storage
            const storageKey = getStorageKey(sectionId);
            const existingData = yield figma.clientStorage.getAsync(storageKey);
            let violations = existingData ? JSON.parse(existingData) : [];
            violations = violations.filter(v => v.id !== violationId);
            // FIX 2: Renumber remaining violations sequentially
            // Get section number
            const section = checklistData.sections.find(s => s.id === sectionId);
            const sectionNumber = (section === null || section === void 0 ? void 0 : section.name.split('.')[0]) || '1';
            // Sort by violation number
            violations.sort((a, b) => {
                const aNum = parseInt(a.number.split('.')[1] || '0');
                const bNum = parseInt(b.number.split('.')[1] || '0');
                return aNum - bNum;
            });
            // Renumber violations
            violations.forEach((v, index) => {
                const oldNumber = v.number;
                const newNumber = `${sectionNumber}.${index + 1}`;
                if (oldNumber !== newNumber) {
                    v.number = newNumber;
                    // Update the grouped frame name
                    const violationGroup = figma.currentPage.findOne(node => node.name === `A11y Violation Frame #${oldNumber}`);
                    if (violationGroup && 'findOne' in violationGroup) {
                        violationGroup.name = `A11y Violation Frame #${newNumber}`;
                        // Update the tag text
                        const tag = violationGroup.findOne(node => node.name === `A11y Tag #${oldNumber}`);
                        if (tag && tag.type === 'FRAME') {
                            tag.name = `A11y Tag #${newNumber}`;
                            const tagText = tag.findOne(node => node.type === 'TEXT');
                            if (tagText) {
                                figma.loadFontAsync(tagText.fontName).then(() => {
                                    tagText.characters = `#${newNumber}`;
                                });
                            }
                        }
                    }
                }
            });
            yield figma.clientStorage.setAsync(storageKey, JSON.stringify(violations));
            // Remove the grouped frame (tag + selected frame)
            const violationGroup = figma.currentPage.findOne(node => node.name === `A11y Violation Frame #${violationNumber}`);
            if (violationGroup) {
                violationGroup.remove();
            }
            // Remove from annotation frame and update
            const sectionName = ((_a = checklistData.sections.find(s => s.id === sectionId)) === null || _a === void 0 ? void 0 : _a.name) || sectionId;
            const annotationName = `A11y ${sectionName}`;
            const annotationFrame = figma.currentPage.findOne(node => node.type === "FRAME" && node.name === annotationName);
            if (annotationFrame) {
                const violationCard = annotationFrame.findOne(node => node.name === `Violation #${violationNumber}`);
                if (violationCard) {
                    violationCard.remove();
                }
                // Rebuild annotation frame cards with correct numbers
                yield rebuildAnnotationFrameCards(annotationFrame, sectionId, violations);
                // Update severity counter row
                yield updateSeverityCounterRow(annotationFrame, sectionId);
                // If no more violations, remove the entire annotation frame
                if (violations.length === 0) {
                    annotationFrame.remove();
                }
            }
            // Reload violations in UI
            yield loadViolations(sectionId);
            figma.notify("✓ Violation deleted successfully");
        }
        catch (error) {
            console.error("Error deleting violation:", error);
            figma.notify("Error deleting violation");
        }
    });
}
// NEW: Rebuild annotation frame cards with correct violation numbers
function rebuildAnnotationFrameCards(frame, sectionId, violations) {
    return __awaiter(this, void 0, void 0, function* () {
        // Remove all violation cards (keep header and counter row)
        const cardsToRemove = frame.findAll(node => node.name.startsWith('Violation #'));
        cardsToRemove.forEach(card => card.remove());
        // Re-add all violations with correct numbers
        for (const violation of violations) {
            yield addViolationCard(frame, violation, violation.severity, violation.comments);
        }
    });
}
function loadViolationForEdit(sectionId, violationId) {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            const storageKey = getStorageKey(sectionId);
            const data = yield figma.clientStorage.getAsync(storageKey);
            const violations = data ? JSON.parse(data) : [];
            const violation = violations.find(v => v.id === violationId);
            if (violation) {
                figma.ui.postMessage({
                    type: "violation-loaded-for-edit",
                    violation,
                });
            }
        }
        catch (error) {
            console.error("Error loading violation for edit:", error);
        }
    });
}
// FIX 3: Update existing violation
function updateViolation(sectionId, data) {
    return __awaiter(this, void 0, void 0, function* () {
        var _a;
        try {
            const storageKey = getStorageKey(sectionId);
            const existingData = yield figma.clientStorage.getAsync(storageKey);
            let violations = existingData ? JSON.parse(existingData) : [];
            const violationIndex = violations.findIndex(v => v.id === data.violationId);
            if (violationIndex === -1) {
                figma.notify("Violation not found");
                return;
            }
            const violation = violations[violationIndex];
            const oldSeverity = violation.severity;
            // Update violation data (keep same number)
            violation.severity = data.severity;
            violation.comments = data.comments;
            violation.resolution = data.resolution;
            yield figma.clientStorage.setAsync(storageKey, JSON.stringify(violations));
            // Update tag color if severity changed
            if (oldSeverity.toLowerCase() !== data.severity.toLowerCase()) {
                const violationGroup = figma.currentPage.findOne(node => node.name === `A11y Violation Frame #${violation.number}`);
                if (violationGroup && 'findOne' in violationGroup) {
                    const tag = violationGroup.findOne(node => node.name === `A11y Tag #${violation.number}`);
                    if (tag && tag.type === 'FRAME') {
                        const severityColors = {
                            critical: { r: 0.5, g: 0.11, b: 0.11 },
                            high: { r: 0.86, g: 0.15, b: 0.15 },
                            medium: { r: 0.92, g: 0.70, b: 0.03 },
                            low: { r: 0.09, g: 0.64, b: 0.29 },
                        };
                        tag.fills = [{
                                type: "SOLID",
                                color: severityColors[data.severity.toLowerCase()] || { r: 0, g: 0, b: 0 }
                            }];
                    }
                }
            }
            // Update annotation frame card
            const sectionName = ((_a = checklistData.sections.find(s => s.id === sectionId)) === null || _a === void 0 ? void 0 : _a.name) || sectionId;
            const annotationName = `A11y ${sectionName}`;
            const annotationFrame = figma.currentPage.findOne(node => node.type === "FRAME" && node.name === annotationName);
            if (annotationFrame) {
                // Remove old card
                const oldCard = annotationFrame.findOne(node => node.name === `Violation #${violation.number}`);
                if (oldCard) {
                    const cardIndex = annotationFrame.children.indexOf(oldCard);
                    oldCard.remove();
                    // Create new card
                    yield addViolationCard(annotationFrame, violation, data.severity, data.comments);
                    // Move new card to old position
                    const newCard = annotationFrame.children[annotationFrame.children.length - 1];
                    if (newCard && cardIndex >= 0) {
                        annotationFrame.insertChild(cardIndex, newCard);
                    }
                }
                // Update severity counter row
                yield updateSeverityCounterRow(annotationFrame, sectionId);
            }
            figma.notify(`✓ Violation #${violation.number} updated successfully`);
            figma.ui.postMessage({
                type: "violation-updated",
                success: true,
            });
        }
        catch (error) {
            console.error("Error updating violation:", error);
            figma.notify("Error updating violation");
            figma.ui.postMessage({
                type: "violation-updated",
                success: false,
            });
        }
    });
}
// FIX 4: Toggle individual violation visibility
function toggleViolationVisibility(sectionId, violationId, violationNumber) {
    return __awaiter(this, void 0, void 0, function* () {
        var _a;
        try {
            const storageKey = getStorageKey(sectionId);
            const existingData = yield figma.clientStorage.getAsync(storageKey);
            let violations = existingData ? JSON.parse(existingData) : [];
            const violation = violations.find(v => v.id === violationId);
            if (!violation)
                return;
            // Toggle visibility
            violation.visible = violation.visible === false ? true : false;
            yield figma.clientStorage.setAsync(storageKey, JSON.stringify(violations));
            // Update grouped frame visibility
            const violationGroup = figma.currentPage.findOne(node => node.name === `A11y Violation Frame #${violationNumber}`);
            if (violationGroup) {
                violationGroup.visible = violation.visible;
            }
            // Update annotation frame card visibility
            const sectionName = ((_a = checklistData.sections.find(s => s.id === sectionId)) === null || _a === void 0 ? void 0 : _a.name) || sectionId;
            const annotationName = `A11y ${sectionName}`;
            const annotationFrame = figma.currentPage.findOne(node => node.type === "FRAME" && node.name === annotationName);
            if (annotationFrame) {
                const card = annotationFrame.findOne(node => node.name === `Violation #${violationNumber}`);
                if (card) {
                    card.visible = violation.visible;
                }
                // Update severity counter row (counts only visible violations)
                yield updateSeverityCounterRow(annotationFrame, sectionId);
            }
            // Reload violations to update UI
            yield loadViolations(sectionId);
            const status = violation.visible ? "visible" : "hidden";
            figma.notify(`Violation #${violationNumber} is now ${status}`);
        }
        catch (error) {
            console.error("Error toggling violation visibility:", error);
            figma.notify("Error toggling visibility");
        }
    });
}
// FIX 5: Toggle all violations of a severity
function toggleSeverityVisibility(sectionId, severity) {
    return __awaiter(this, void 0, void 0, function* () {
        var _a, _b;
        try {
            const storageKey = getStorageKey(sectionId);
            const existingData = yield figma.clientStorage.getAsync(storageKey);
            let violations = existingData ? JSON.parse(existingData) : [];
            // Find all violations of this severity
            const severityViolations = violations.filter(v => v.severity.toLowerCase() === severity.toLowerCase());
            if (severityViolations.length === 0)
                return;
            // Check if all are currently visible
            const allVisible = severityViolations.every(v => v.visible !== false);
            const newVisibility = !allVisible;
            // Update all violations of this severity
            for (const violation of severityViolations) {
                violation.visible = newVisibility;
                // Update grouped frame visibility
                const violationGroup = figma.currentPage.findOne(node => node.name === `A11y Violation Frame #${violation.number}`);
                if (violationGroup) {
                    violationGroup.visible = newVisibility;
                }
                // Update annotation frame card visibility
                const sectionName = ((_a = checklistData.sections.find(s => s.id === sectionId)) === null || _a === void 0 ? void 0 : _a.name) || sectionId;
                const annotationName = `A11y ${sectionName}`;
                const annotationFrame = figma.currentPage.findOne(node => node.type === "FRAME" && node.name === annotationName);
                if (annotationFrame) {
                    const card = annotationFrame.findOne(node => node.name === `Violation #${violation.number}`);
                    if (card) {
                        card.visible = newVisibility;
                    }
                }
            }
            yield figma.clientStorage.setAsync(storageKey, JSON.stringify(violations));
            // Update severity counter row
            const sectionName = ((_b = checklistData.sections.find(s => s.id === sectionId)) === null || _b === void 0 ? void 0 : _b.name) || sectionId;
            const annotationName = `A11y ${sectionName}`;
            const annotationFrame = figma.currentPage.findOne(node => node.type === "FRAME" && node.name === annotationName);
            if (annotationFrame) {
                yield updateSeverityCounterRow(annotationFrame, sectionId);
            }
            // Reload violations to update UI
            yield loadViolations(sectionId);
            const status = newVisibility ? "visible" : "hidden";
            const count = severityViolations.length;
            figma.notify(`${count} ${severity} violation${count > 1 ? 's' : ''} now ${status}`);
        }
        catch (error) {
            console.error("Error toggling severity visibility:", error);
            figma.notify("Error toggling visibility");
        }
    });
}
// FIX 6: Load all violations from all sections
function loadAllViolations() {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            const allViolations = [];
            for (const section of checklistData.sections) {
                const storageKey = getStorageKey(section.id);
                const data = yield figma.clientStorage.getAsync(storageKey);
                const violations = data ? JSON.parse(data) : [];
                // Add section info to each violation
                violations.forEach(v => {
                    allViolations.push(Object.assign(Object.assign({}, v), { sectionId: section.id, sectionName: section.name, sectionIcon: section.icon }));
                });
            }
            figma.ui.postMessage({
                type: "all-violations-loaded",
                violations: allViolations,
            });
        }
        catch (error) {
            console.error("Error loading all violations:", error);
            figma.ui.postMessage({
                type: "all-violations-loaded",
                violations: [],
            });
        }
    });
}
