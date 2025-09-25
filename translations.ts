import type { NavLink, Testimonial } from './types';

interface Translations {
    [key: string]: any;
}

export const translations: Translations = {
    en: {
        header: {
            brand: "AgriGenius",
            navLinks: [
                { name: 'Home', href: '#home' },
                { name: 'Features', href: '#features' },
                { name: 'Marketplace', href: '#leasing' },
                { name: 'Testimonials', href: '#testimonials' },
            ],
            login: "Login",
            logout: "Logout",
        },
        hero: {
            title: "Smart Farming with AI",
            subtitle: "Boost Yields, Detect Risks, Lease Land",
            ctaGetStarted: "Get Started",
        },
        publicStockTracker: {
            title: "State-wise Public Food Stock",
            subtitle: "A transparent, real-time view of essential commodity reserves across India to ensure public food security.",
            selectStatePrompt: "Select a State to view stock levels",
            verified: "Verified on Blockchain",
            lastUpdated: "Last Updated",
            status: "Status",
            stateWiseStockData: [
                {
                    stateName: "Punjab",
                    commodities: [
                        { name: "Wheat", stock: 8.5, unit: "million tons", status: "Stable" },
                        { name: "Rice", stock: 5.2, unit: "million tons", status: "Stable" },
                        { name: "Pulses", stock: 0.8, unit: "million tons", status: "Sufficient" },
                        { name: "Cooking Oil", stock: 0.3, unit: "million tons", status: "Sufficient" },
                    ]
                },
                {
                    stateName: "Odisha",
                    commodities: [
                        { name: "Rice", stock: 4.1, unit: "million tons", status: "Stable" },
                        { name: "Pulses", stock: 1.2, unit: "million tons", status: "Stable" },
                        { name: "Wheat", stock: 0.5, unit: "million tons", status: "Sufficient" },
                        { name: "Cooking Oil", stock: 0.4, unit: "million tons", status: "Sufficient" },
                    ]
                },
                {
                    stateName: "Maharashtra",
                    commodities: [
                        { name: "Pulses", stock: 2.5, unit: "million tons", status: "Stable" },
                        { name: "Wheat", stock: 3.1, unit: "million tons", status: "Stable" },
                        { name: "Rice", stock: 2.9, unit: "million tons", status: "Sufficient" },
                        { name: "Cooking Oil", stock: 0.9, unit: "million tons", status: "Sufficient" },
                    ]
                },
                {
                    stateName: "West Bengal",
                    commodities: [
                        { name: "Rice", stock: 6.8, unit: "million tons", status: "Stable" },
                        { name: "Pulses", stock: 1.5, unit: "million tons", status: "Sufficient" },
                        { name: "Wheat", stock: 1.2, unit: "million tons", status: "Sufficient" },
                        { name: "Cooking Oil", stock: 0.7, unit: "million tons", status: "Sufficient" },
                    ]
                }
            ]
        },
        yieldPrediction: {
            title: "AI-Powered Farm Intelligence",
            subtitle: "Gain actionable insights to maximize your farm's potential and profitability.",
            cards: [
                { title: "Predicted Yield", value: "120 tons", description: "Projected harvest for the upcoming season based on current data." },
                { title: "Soil Health", value: "8.2/10", description: "Overall soil quality score, indicating nutrient levels and moisture." },
                { title: "Crop Suitability", value: "Soybean", description: "Best crop recommendation for your specific soil and weather conditions." }
            ],
            chartTitle: "Crop Suitability Dashboard",
            chartBarLabel: "Suitability Score (%)",
            yieldData: [
                { name: 'Corn', suitability: 85, soil: 'Loamy' },
                { name: 'Wheat', suitability: 78, soil: 'Clay' },
                { name: 'Soybean', suitability: 92, soil: 'Silt' },
                { name: 'Tomato', suitability: 88, soil: 'Sandy' },
                { name: 'Potato', suitability: 75, soil: 'Peaty' },
            ],
        },
        pestDetection: {
            title: "AI-Powered Pest & Disease Detection",
            subtitle: "Upload an image of a plant leaf, and our AI will identify potential diseases and recommend solutions.",
            uploadTitle: "Upload an Image",
            uploadPrompt: "Drag & drop an image of a crop leaf here, or click to select a file",
            analyzingButton: "Analyzing...",
            analyzeButton: "Analyze Plant Health",
            clearButton: "Clear Image",
            newAnalysisButton: "Start New Analysis",
            analysisResultTitle: "Analysis Result",
            diseaseLabel: "Detected Disease",
            cropLabel: "Crop Type",
            confidenceLabel: "Confidence",
            solutionLabel: "Recommended Solution",
            rotationLabel: "Crop Rotation Advice",
            errorTitle: "Analysis Failed",
            errorGeneric: "An error occurred during analysis. Please try again with a clear, well-lit image.",
            errorFileSize: "File is too large. Please upload an image under 4MB.",
            errorFileType: "Invalid file type. Please upload a JPEG, PNG, or WEBP image."
        },
        weatherAlert: {
            title: "Real-Time Weather Alerts",
            subtitle: "Stay ahead of changing conditions with hyperlocal forecasts and critical alerts for your location.",
            currentWeatherFor: "Current Weather for:",
            feelsLike: "Feels Like",
            precipitation: "Precipitation",
            humidity: "Humidity",
            activeAlerts: "Active Alerts",
            loading: "Fetching weather data...",
            error: "Could not retrieve weather data. Please try again later.",
            yourLocation: "Your Location",
            defaultLocation: "Bhubaneswar, IN",
            conditions: {
                clear: "Clear Sky",
                mainlyClear: "Mainly Clear",
                cloudy: "Cloudy",
                rain: "Rain",
                rainShowers: "Rain Showers",
            },
            alerts: {
                noAlerts: "No critical alerts for the next 24 hours.",
                rainTitle: "Rain Expected:",
                rainDescription: "High chance of rain tomorrow. Secure equipment and check drainage.",
                heatTitle: "Heat Advisory:",
                heatDescription: "High temperatures expected tomorrow. Ensure adequate irrigation for crops."
            }
        },
        landLeasing: {
            title: "Land Leasing Marketplace",
            subtitle: "Find the perfect plot for your next harvest. Connect directly with landowners near you.",
            useMyLocation: "Use My Location",
            findingLocation: "Finding your location...",
            locationUpdated: "Location updated!",
            searchPlaceholder: "Enter city, state, or zip code...",
            filters: {
                size: "Land Size",
                price: "Price Range",
                soil: "Soil Type",
                any: "Any",
            },
            sizeOptions: {
                "any": "Any Size",
                "<5": "< 5 Acres",
                "5-20": "5-20 Acres",
                ">20": "> 20 Acres"
            },
            priceOptions: {
                "any": "Any Price",
                "<500": "< ₹500/year",
                "500-1000": "₹500 - ₹1000/year",
                ">1000": "> ₹1000/year"
            },
            soilOptions: {
                "any": "Any Soil",
                "Loamy": "Loamy",
                "Sandy": "Sandy",
                "Clay": "Clay",
                "Silt": "Silt"
            },
            card: {
                acres: "Acres",
                priceUnit: "/acre/year",
                soilType: "Soil Type",
                verified: "Verified",
                viewDetails: "View Details",
                away: "away"
            },
            noResults: "No land listings match your criteria.",
            noResultsHint: "Try adjusting your filters or search area.",
            noResultsHintWithLocation: "Try adjusting your filters. We're showing plots within a 600km radius.",
            error: "Could not get your location. Please use the search bar or grant location permissions.",
            geolocationNotSupported: "Geolocation is not supported by your browser."
        },
        testimonials: {
            title: "Success Stories from Our Community",
            subtitle: "Hear how AgriGenius is transforming farming and land management across the country.",
            testimonialData: [
                { quote: "The yield predictions were incredibly accurate. I increased my corn harvest by 20% this season! AgriGenius is a game-changer.", name: "John Carter", role: "Corn Farmer, Iowa", avatar: "https://picsum.photos/id/1005/100/100" },
                { quote: "Leasing my idle land through the marketplace was seamless. I'm now earning passive income from a plot that was just sitting empty.", name: "Sarah Evans", role: "Landowner, California", avatar: "https://picsum.photos/id/1027/100/100" },
                { quote: "The pest detection feature saved my tomato crop. It identified Early Blight a week before I would have noticed it myself.", name: "Maria Garcia", role: "Organic Farmer, Florida", avatar: "https://picsum.photos/id/1011/100/100" }
            ]
        },
        footer: {
            brand: "AgriGenius",
            tagline: "AI-powered insights for modern agriculture and land management.",
            quickLinks: {
                title: "Quick Links",
                links: [
                    { name: "About Us", href: "#" },
                    { name: "Contact", href: "#" },
                    { name: "Privacy Policy", href: "#" },
                    { name: "FAQ", href: "#" },
                ]
            },
            followUs: { title: "Follow Us" },
            newsletter: {
                title: "Newsletter",
                description: "Get the latest farming tips and weather updates.",
                placeholder: "Your email",
                button: "Subscribe"
            },
            copyright: "© {year} AgriGenius. All Rights Reserved."
        },
        chatbot: {
            title: "AgriBot Assistant",
            initialMessage: "Hello! I'm AgriBot. How can I help you with your farm today?",
            placeholder: "Ask a question...",
            openChat: "Open chat",
            closeChat: "Close chat",
            inputLabel: "Your message",
            sendLabel: "Send message",
            keywords: {
                greetings: ["hello", "hi", "hey"],
                pests: ["tomato", "pest", "disease", "sick", "bad"],
                weather: ["weather", "forecast", "rain"],
                land: ["land", "lease", "acres", "plot"],
                thanks: ["thanks", "thank you"]
            },
            responses: {
                greeting: "Hello there! How can I help you with your farm today?",
                pests: "It sounds like you might have a pest or disease issue. You can check our Pest Detection section for common problems.",
                weather: "You can find detailed, real-time weather information in the Weather Alert section of the page.",
                land: "Looking for land? Our Land Leasing Marketplace is the perfect place to start your search.",
                thanks: "You're very welcome! Is there anything else I can help with?",
                fallback: "I can help with questions about pests, weather, and land leasing. What's on your mind?"
            }
        },
        dashboard: {
            farmer: "Farmer",
            farmerWelcome: "Welcome Back, Farmer John!",
            farmerSubtitle: "Here's a real-time overview of your farm's status.",
        },
        farmSummary: {
            title: "Farm Health Summary",
            loading: "Calculating farm health...",
            error: "Failed to load farm summary.",
            yield: "Projected Yield",
            yieldUnit: "tons",
            nutrients: "Nutrient Levels",
            irrigation: "Irrigation",
            moisture: "Avg. Soil Moisture"
        },
        pestAlert: {
            title: "Active Pest Warnings",
            in: "in",
            severity: "Severity",
            details: "Details",
            loading: "Scanning for active threats...",
            error: "Failed to load pest alerts.",
            noAlerts: "No active pest warnings. Your crops are looking healthy!",
            mock: {
                crop1: "Tomatoes (Plot A)",
                time1: "Detected 2 hours ago",
                crop2: "Corn (Plot C)",
                time2: "Detected 8 hours ago",
                crop3: "Leafy Greens (Greenhouse)",
                time3: "Detected yesterday",
                crop4: "Soybeans (Plot B)",
                time4: "Detected 3 days ago",
                crop5: "Potatoes (Plot D)",
                time5: "Detected 4 days ago",
            }
        },
        weatherWidget: {
            title: "Hyperlocal Weather",
            yourLocation: "Your Location",
            defaultLocation: "Central Valley, CA",
            loadingFor: "Fetching weather for",
            loadingLocation: "Accessing your location...",
            feelsLike: "Feels Like",
            wind: "Wind",
            humidity: "Humidity",
            forecast: "Forecast",
            conditions: {
                clear: "Clear Sky",
                mainlyClear: "Mainly Clear",
                rain: "Rain",
                rainShowers: "Rain Showers",
                cloudy: "Cloudy"
            },
            errors: {
                serviceUnavailable: "Weather data service is currently unavailable.",
                fetchFailed: "Failed to fetch weather data.",
                unknown: "An unknown error occurred.",
                geolocationNotSupported: "Geolocation not supported. Showing default location.",
                locationDenied: "Location access denied. Showing default location.",
                noData: "Could not retrieve weather data."
            }
        },
        tasks: {
            title: "Task Reminders",
            loading: "Loading your tasks...",
            error: "Failed to load tasks.",
            placeholder: "Add a new task...",
            markComplete: "Mark task as complete",
            markIncomplete: "Mark task as incomplete",
            delete: "Delete task",
            mock: {
                task1: "Check irrigation system for Plot A",
                task2: "Apply organic fertilizer to corn crop",
                task3: "Scout for Early Blight on tomatoes",
                task4: "Calibrate the grain moisture meter",
                task5: "Order new seeds for next season",
                task6: "Review last month's yield report",
                due1: "Today",
                due2: "Tomorrow",
                due3: "In 3 days",
                due4: "Yesterday"
            }
        },
        yieldPredictionWidget: {
            title: "AI Yield Predictor",
            subtitle: "Chat with our AI to get a detailed yield prediction for your crops.",
            initialMessage: "I can help predict your crop yield. What crop are you growing?",
            predictionContext: "Predicting for {location}. Last year's total rainfall was approx. {rainfall}mm.",
            errorEnvData: "Could not fetch location-specific environmental data. Using general model.",
            loadingEnvData: "Fetching local environmental data...",
            predictedYield: "Predicted Yield",
            yieldRange: "Yield Range",
            confidence: "Confidence",
            analysis: "Analysis",
            error: "Sorry, I encountered an error. Please try again or start a new prediction.",
            typing: "AI is thinking...",
            startNewPrediction: "Start New Prediction",
            inputPlaceholder: "e.g., Rice in 2 acres, sandy loam soil...",
            feedback: {
                prompt: "Was this prediction helpful?",
                placeholder: "Any additional comments? (optional)",
                submit: "Submit Feedback",
                thanks: "Thank you for your feedback!"
            }
        },
        inventoryWidget: {
            title: "Harvest Inventory & Sales",
            loading: "Loading inventory...",
            error: "Failed to load inventory data.",
            noItems: "No harvests logged yet. Add your first harvest to begin.",
            addHarvest: "Add New Harvest",
            currentStock: "Current Stock",
            logSale: "Log Sale",
            salesHistory: "Sales History",
            noSales: "No sales recorded for this item yet.",
            // New Dashboard Stats
            totalValue: "Total Inventory Value",
            uniqueCrops: "Unique Crops",
            totalRevenue: "Total Sales Revenue",
            estimatedValue: "Est. Value",
            logSaleInline: "Log a Sale",
            mock: {
                crop1: "Tomatoes",
                crop2: "Corn",
                crop3: "Potatoes",
                agentName: "Agent Verma"
            },
            // Blockchain
            verifiedOnBlockchain: "Verified on Blockchain",
            viewProvenance: "View Provenance",
            provenanceModalTitle: "Digital Provenance Certificate",
            digitalReceiptTitle: "Official Digital Receipt",
            scanForDetails: "Scan QR code to verify this product's journey.",
            harvestDate: "Harvest Date",
            initialQuantity: "Initial Quantity",
            blockchainTxID: "Blockchain Transaction ID",
            supplyChainJourney: "Supply Chain Journey",
            journeyStep1: "Harvested at Farm",
            qrCodeData: {
                title: "AgriGenius Product Verification",
                crop: "Crop",
                harvested: "Harvested On",
                farm: "Farm",
                traceId: "Trace ID"
            },
            // Add Harvest Modal
            addModalTitle: "Log a New Harvest",
            cropNameLabel: "Crop Name",
            cropNamePlaceholder: "e.g., Tomatoes",
            quantityLabel: "Initial Quantity",
            unitLabel: "Unit",
            units: {
                kg: "kg",
                ton: "ton",
                quintal: "quintal"
            },
            addHarvestButton: "Add to Inventory",
            // Log Sale Modal/Inline
            logSaleModalTitle: "Log a Sale for",
            quantitySoldLabel: "Quantity Sold",
            pricePerUnitLabel: "Price per Unit (₹)",
            buyerLabel: "Buyer",
            buyerPlaceholder: "e.g., Local Market",
            logSaleButton: "Record Sale",
            // B2G
            buyerTypeLabel: "Buyer Type",
            privateBuyer: "Private",
            governmentBuyer: "Government",
            procurementIdLabel: "Procurement ID",
            procurementIdPlaceholder: "e.g., GOV-12345",
            agencyNameLabel: "Agency Name",
            agencyNamePlaceholder: "e.g., Food Corp. of India",
            verification: {
                verifiedBy: "Verified by: {agent}",
                verifiedOn: "on {date}",
                approveButton: "Approve"
            },
            journey: {
                procuredBy: "Procured by {agency}",
                qualityCheck: "Quality Check",
                subsidy: "Subsidy",
                status: {
                    pending: "Pending",
                    pendingVerification: "Pending Verification",
                    approved: "Approved",
                    rejected: "Rejected",
                    processed: "Processed",
                    ineligible: "Ineligible"
                }
            },
            // General
            close: "Close",
            cancel: "Cancel",
            save: "Save",
        },
        coldStorageWidget: {
            title: "Cold Storage & Logistics",
            subtitle: "Manage your post-harvest supply chain with ease.",
            findStorageButton: "Find Nearby Storage",
            logisticsTitle: "Logistics Partners",
            marketPricesTitle: "Live Market Prices",
            callNow: "Call Now",
            getDirections: "Get Directions",
            modal: {
                title: "Nearby Cold Storage",
                capacityLabel: "Available Capacity",
                priceLabel: "Price",
                priceUnit: "/ton/month",
                distanceUnit: "km away",
                findingLocation: "Finding your location...",
                error: "Could not get location. Showing all facilities.",
                noFacilitiesWithinRange: "No cold storage facilities found within an 800km radius."
            },
            facilities: [
                { id: 'cs1', name: "AgriCool Solutions", location: "Nashik, MH", lat: 19.9975, lon: 73.7898, capacityTons: 500, pricePerTonPerMonth: 800 },
                { id: 'cs2', name: "FreshKeep Storage", location: "Hapur, UP", lat: 28.7301, lon: 77.7779, capacityTons: 1200, pricePerTonPerMonth: 750 },
                { id: 'cs3', name: "Himalayan Cold Chain", location: "Shimla, HP", lat: 31.1048, lon: 77.1734, capacityTons: 300, pricePerTonPerMonth: 950 },
                { id: 'cs4', name: "Coastal Cold Storage", location: "Puri, OD", lat: 19.8134, lon: 85.8312, capacityTons: 450, pricePerTonPerMonth: 850 }
            ],
            partners: [
                { id: 'lp1', name: "KisanConnect Transport", vehicleType: "Refrigerated Trucks", contact: "9876543210" },
                { id: 'lp2', name: "AgroHaul Logistics", vehicleType: "Multi-Commodity Carriers", contact: "8765432109" },
            ],
            marketPrices: [
                { id: 'mp1', commodity: "Tomato", price: 2500, change: 'up' },
                { id: 'mp2', commodity: "Potato", price: 1800, change: 'down' },
                { id: 'mp3', commodity: "Onion", price: 2100, change: 'up' },
                { id: 'mp4', commodity: "Wheat", price: 2250, change: 'down' },
                { id: 'mp5', commodity: "Corn", price: 1950, change: 'up' },
                { id: 'mp6', commodity: "Soybean", price: 3100, change: 'down' },
            ]
        },
        governmentSchemesWidget: {
            title: "Government Schemes & Subsidies",
            subtitle: "Discover programs and financial support for your farm.",
            viewDetails: "View Details",
            applyNow: "Apply Now",
            modal: {
                aboutScheme: "About the Scheme",
                eligibilityTitle: "Eligibility Criteria",
                documentsTitle: "Required Documents"
            },
            schemes: [
                {
                    id: 's1',
                    name: "PM-KISAN Scheme",
                    category: "Financial Aid",
                    description: "Provides income support of ₹6,000 per year to all landholding farmer families.",
                    fullDescription: "The Pradhan Mantri Kisan Samman Nidhi (PM-KISAN) is a central sector scheme with 100% funding from the Government of India. It provides an income support of ₹6,000/- per year in three equal installments to all landholding farmer families.",
                    eligibility: ["Must be an Indian citizen.", "Must own cultivable land.", "Certain exclusion criteria apply (e.g., institutional landholders, high-income individuals)."],
                    documents: ["Aadhaar Card", "Landholding papers", "Bank account details"],
                    applyLink: "https://pmkisan.gov.in/"
                },
                {
                    id: 's2',
                    name: "Pradhan Mantri Fasal Bima Yojana (PMFBY)",
                    category: "Crop Insurance",
                    description: "Insurance coverage and financial support to farmers in the event of failure of any of the notified crops.",
                    fullDescription: "PMFBY aims to provide a comprehensive insurance cover against failure of the crop thus helping in stabilising the income of the farmers. It covers all non-preventable natural risks from pre-sowing to post-harvest.",
                    eligibility: ["All farmers including sharecroppers and tenant farmers growing notified crops in the notified areas are eligible for coverage."],
                    documents: ["Land records", "Aadhaar Card", "Bank passbook", "Crop sowing certificate"],
                    applyLink: "https://pmfby.gov.in/"
                },
                {
                    id: 's3',
                    name: "Kisan Credit Card (KCC)",
                    category: "Loan / Credit",
                    description: "Provides farmers with timely access to credit for their cultivation and other needs.",
                    fullDescription: "The KCC scheme was introduced to ensure that the credit requirements for farmers in the agriculture, fisheries and animal husbandry sector were being met. This was done by helping them avail short-term loans and providing them with a credit limit to purchase equipment and for their other expenses as well.",
                    eligibility: ["All farmers - individuals/joint borrowers who are owner cultivators.", "Tenant farmers, oral lessees & sharecroppers.", "Self Help Groups (SHGs) or Joint Liability Groups (JLGs) of farmers."],
                    documents: ["Completed application form", "Identity proof (Aadhaar, PAN, etc.)", "Address proof", "Land documents"],
                    applyLink: "https://www.sbi.co.in/web/agri-rural/agriculture-banking/kisan-credit-card"
                }
            ]
        },
        marketPriceWidget: {
            title: "Market Price Analysis & Forecast",
            subtitle: "Analyze historical trends and get AI-powered price predictions.",
            selectCommodity: "Select a Commodity",
            historicalPrice: "Historical Price (₹/Quintal)",
            commodities: {
                "Tomato": "Tomato",
                "Wheat": "Wheat",
                "Potato": "Potato"
            },
            initialMessage: "I can help predict future market prices. What would you like to know?",
            inputPlaceholder: "e.g., Forecast for next 3 months?",
            typing: "AI is analyzing...",
            error: "Sorry, I couldn't generate a forecast. Please try again.",
            forecastResult: "AI Price Forecast",
            predictedRange: "Predicted Range",
            confidence: "Confidence",
            analysis: "Analysis",
            // Mock historical data
            historicalData: {
                "Tomato": [ { "date": "Jan", "price": 2200 }, { "date": "Feb", "price": 2400 }, { "date": "Mar", "price": 2100 }, { "date": "Apr", "price": 2500 }, { "date": "May", "price": 2800 }, { "date": "Jun", "price": 3100 }, { "date": "Jul", "price": 3500 }, { "date": "Aug", "price": 3200 }, { "date": "Sep", "price": 2900 }, { "date": "Oct", "price": 2600 }, { "date": "Nov", "price": 2400 }, { "date": "Dec", "price": 2700 } ],
                "Wheat": [ { "date": "Jan", "price": 2050 }, { "date": "Feb", "price": 2080 }, { "date": "Mar", "price": 2100 }, { "date": "Apr", "price": 2150 }, { "date": "May", "price": 2200 }, { "date": "Jun", "price": 2250 }, { "date": "Jul", "price": 2230 }, { "date": "Aug", "price": 2200 }, { "date": "Sep", "price": 2180 }, { "date": "Oct", "price": 2160 }, { "date": "Nov", "price": 2120 }, { "date": "Dec", "price": 2140 } ],
                "Potato": [ { "date": "Jan", "price": 1500 }, { "date": "Feb", "price": 1400 }, { "date": "Mar", "price": 1600 }, { "date": "Apr", "price": 1700 }, { "date": "May", "price": 1650 }, { "date": "Jun", "price": 1800 }, { "date": "Jul", "price": 1900 }, { "date": "Aug", "price": 1850 }, { "date": "Sep", "price": 1750 }, { "date": "Oct", "price": 1600 }, { "date": "Nov", "price": 1550 }, { "date": "Dec", "price": 1650 } ]
            }
        }
    },
    hi: {
        header: {
            brand: "एग्रीजीनियस",
            navLinks: [
                { name: 'होम', href: '#home' },
                { name: 'विशेषताएँ', href: '#features' },
                { name: 'बाज़ार', href: '#leasing' },
                { name: 'प्रशंसापत्र', href: '#testimonials' },
            ],
            login: "लॉग इन करें",
            logout: "लॉग आउट",
        },
        hero: {
            title: "AI के साथ स्मार्ट खेती",
            subtitle: "उपज बढ़ाएँ, जोखिमों का पता लगाएँ, भूमि पट्टे पर दें",
            ctaGetStarted: "शुरू करें",
        },
        publicStockTracker: {
            title: "राज्य-वार सार्वजनिक खाद्य स्टॉक",
            subtitle: "सार्वजनिक खाद्य सुरक्षा सुनिश्चित करने के लिए पूरे भारत में आवश्यक वस्तु भंडार का एक पारदर्शी, वास्तविक समय का दृश्य।",
            selectStatePrompt: "स्टॉक स्तर देखने के लिए एक राज्य चुनें",
            verified: "ब्लॉकचेन पर सत्यापित",
            lastUpdated: "अंतिम अपडेट",
            status: "स्थिति",
            stateWiseStockData: [
                {
                    stateName: "पंजाब",
                    commodities: [
                        { name: "गेहूं", stock: 8.5, unit: "मिलियन टन", status: "स्थिर" },
                        { name: "चावल", stock: 5.2, unit: "मिलियन टन", status: "स्थिर" },
                        { name: "दालें", stock: 0.8, unit: "मिलियन टन", status: "पर्याप्त" },
                        { name: "खाना पकाने का तेल", stock: 0.3, unit: "मिलियन टन", status: "पर्याप्त" },
                    ]
                },
                {
                    stateName: "ओडिशा",
                    commodities: [
                        { name: "चावल", stock: 4.1, unit: "मिलियन टन", status: "स्थिर" },
                        { name: "दालें", stock: 1.2, unit: "मिलियन टन", status: "स्थिर" },
                        { name: "गेहूं", stock: 0.5, unit: "मिलियन टन", status: "पर्याप्त" },
                        { name: "खाना पकाने का तेल", stock: 0.4, unit: "मिलियन टन", status: "पर्याप्त" },
                    ]
                },
                {
                    stateName: "महाराष्ट्र",
                    commodities: [
                        { name: "दालें", stock: 2.5, unit: "मिलियन टन", status: "स्थिर" },
                        { name: "गेहूं", stock: 3.1, unit: "मिलियन टन", status: "स्थिर" },
                        { name: "चावल", stock: 2.9, unit: "मिलियन टन", status: "पर्याप्त" },
                        { name: "खाना पकाने का तेल", stock: 0.9, unit: "मिलियन टन", status: "पर्याप्त" },
                    ]
                },
                {
                    stateName: "पश्चिम बंगाल",
                    commodities: [
                        { name: "चावल", stock: 6.8, unit: "मिलियन टन", status: "स्थिर" },
                        { name: "दालें", stock: 1.5, unit: "मिलियन टन", status: "पर्याप्त" },
                        { name: "गेहूं", stock: 1.2, unit: "मिलियन टन", status: "पर्याप्त" },
                        { name: "खाना पकाने का तेल", stock: 0.7, unit: "मिलियन टन", status: "पर्याप्त" },
                    ]
                }
            ]
        },
        yieldPrediction: {
            title: "AI-संचालित कृषि इंटेलिजेंस",
            subtitle: "अपने खेत की क्षमता और लाभप्रदता को अधिकतम करने के लिए कार्रवाई योग्य अंतर्दृष्टि प्राप्त करें।",
            cards: [
                { title: "अनुमानित उपज", value: "120 टन", description: "वर्तमान डेटा के आधार पर आगामी सीज़न के लिए अनुमानित फसल।" },
                { title: "मृदा स्वास्थ्य", value: "8.2/10", description: "समग्र मृदा गुणवत्ता स्कोर, पोषक तत्वों के स्तर और नमी का संकेत देता है।" },
                { title: "फसल उपयुक्तता", value: "सोयाबीन", description: "आपकी विशिष्ट मिट्टी और मौसम की स्थिति के लिए सर्वोत्तम फसल की सिफारिश।" }
            ],
            chartTitle: "फसल उपयुक्तता डैशबोर्ड",
            chartBarLabel: "उपयुक्तता स्कोर (%)",
            yieldData: [
                { name: 'मक्का', suitability: 85, soil: 'दोमट' },
                { name: 'गेहूँ', suitability: 78, soil: 'चिकनी' },
                { name: 'सोयाबीन', suitability: 92, soil: 'गाद' },
                { name: 'टमाटर', suitability: 88, soil: 'रेतीली' },
                { name: 'आलू', suitability: 75, soil: 'पीट' },
            ],
        },
        pestDetection: {
            title: "AI-संचालित कीट और रोग पहचान",
            subtitle: "एक पौधे के पत्ते की तस्वीर अपलोड करें, और हमारा AI संभावित रोगों की पहचान करेगा और समाधान सुझाएगा।",
            uploadTitle: "एक तस्वीर अपलोड करें",
            uploadPrompt: "फसल के पत्ते की एक तस्वीर यहाँ खींचें और छोड़ें, या एक फ़ाइल चुनने के लिए क्लिक करें",
            analyzingButton: "विश्लेषण हो रहा है...",
            analyzeButton: "पौधे के स्वास्थ्य का विश्लेषण करें",
            clearButton: "तस्वीर साफ़ करें",
            newAnalysisButton: "नया विश्लेषण शुरू करें",
            analysisResultTitle: "विश्लेषण परिणाम",
            diseaseLabel: "पता लगाया गया रोग",
            cropLabel: "फसल का प्रकार",
            confidenceLabel: "आत्मविश्वास",
            solutionLabel: "अनुशंसित समाधान",
            rotationLabel: "फसल चक्र सलाह",
            errorTitle: "विश्लेषण विफल",
            errorGeneric: "विश्लेषण के दौरान एक त्रुटि हुई। कृपया एक स्पष्ट, अच्छी रोशनी वाली तस्वीर के साथ पुनः प्रयास करें।",
            errorFileSize: "फ़ाइल बहुत बड़ी है। कृपया 4MB से कम की तस्वीर अपलोड करें।",
            errorFileType: "अमान्य फ़ाइल प्रकार। कृपया एक JPEG, PNG, या WEBP तस्वीर अपलोड करें।"
        },
        weatherAlert: {
            title: "वास्तविक समय मौसम अलर्ट",
            subtitle: "अपने स्थान के लिए हाइपरलोकल पूर्वानुमान और महत्वपूर्ण अलर्ट के साथ बदलती परिस्थितियों से आगे रहें।",
            currentWeatherFor: "के लिए वर्तमान मौसम:",
            feelsLike: "महसूस होता है",
            precipitation: "वर्षा",
            humidity: "नमी",
            activeAlerts: "सक्रिय अलर्ट",
            loading: "मौसम डेटा प्राप्त किया जा रहा है...",
            error: "मौसम डेटा प्राप्त नहीं किया जा सका। कृपया बाद में पुनः प्रयास करें।",
            yourLocation: "आपका स्थान",
            defaultLocation: "भुवनेश्वर, भारत",
            conditions: {
                clear: "साफ़ आकाश",
                mainlyClear: "मुख्यतः साफ़",
                cloudy: "बादल छाए रहेंगे",
                rain: "बारिश",
                rainShowers: "बारिश की बौछारें",
            },
            alerts: {
                noAlerts: "अगले 24 घंटों के लिए कोई महत्वपूर्ण अलर्ट नहीं।",
                rainTitle: "बारिश की उम्मीद:",
                rainDescription: "कल बारिश की उच्च संभावना है। उपकरण सुरक्षित करें और जल निकासी की जांच करें।",
                heatTitle: "गर्मी की सलाह:",
                heatDescription: "कल उच्च तापमान की उम्मीद है। फसलों के लिए पर्याप्त सिंचाई सुनिश्चित करें।"
            }
        },
        landLeasing: {
            title: "भूमि पट्टा बाज़ार",
            subtitle: "अपनी अगली फसल के लिए सही भूखंड खोजें। अपने आस-पास के भूस्वामियों से सीधे जुड़ें।",
            useMyLocation: "मेरा स्थान उपयोग करें",
            findingLocation: "आपका स्थान ढूंढा जा रहा है...",
            locationUpdated: "स्थान अपडेट हो गया!",
            searchPlaceholder: "शहर, राज्य, या पिन कोड दर्ज करें...",
            filters: {
                size: "भूमि का आकार",
                price: "मूल्य सीमा",
                soil: "मिट्टी का प्रकार",
                any: "कोई भी",
            },
            sizeOptions: {
                "any": "कोई भी आकार",
                "<5": "< 5 एकड़",
                "5-20": "5-20 एकड़",
                ">20": "> 20 एकड़"
            },
            priceOptions: {
                "any": "कोई भी मूल्य",
                "<500": "< ₹500/वर्ष",
                "500-1000": "₹500 - ₹1000/वर्ष",
                ">1000": "> ₹1000/वर्ष"
            },
            soilOptions: {
                "any": "कोई भी मिट्टी",
                "Loamy": "दोमट",
                "Sandy": "रेतीली",
                "Clay": "चिकनी",
                "Silt": "गाद"
            },
            card: {
                acres: "एकड़",
                priceUnit: "/एकड़/वर्ष",
                soilType: "मिट्टी का प्रकार",
                verified: "सत्यापित",
                viewDetails: "विवरण देखें",
                away: "दूर"
            },
            noResults: "आपके मानदंडों से मेल खाने वाली कोई भूमि सूची नहीं है।",
            noResultsHint: "अपने फ़िल्टर समायोजित करने या खोज क्षेत्र को बदलने का प्रयास करें।",
            noResultsHintWithLocation: "अपने फ़िल्टर समायोजित करने का प्रयास करें। हम आपके स्थान के 600 किमी के दायरे में भूखंड दिखा रहे हैं।",
            error: "आपका स्थान प्राप्त नहीं किया जा सका। कृपया खोज बार का उपयोग करें या स्थान की अनुमति दें।",
            geolocationNotSupported: "आपका ब्राउज़र जियोलोकेशन का समर्थन नहीं करता है।"
        },
        testimonials: {
            title: "हमारे समुदाय से सफलता की कहानियाँ",
            subtitle: "सुनें कि कैसे एग्रीजीनियस देश भर में खेती और भूमि प्रबंधन को बदल रहा है।",
            testimonialData: [
                { quote: "उपज की भविष्यवाणियाँ अविश्वसनीय रूप से सटीक थीं। मैंने इस सीज़न में अपनी मक्के की फसल में 20% की वृद्धि की! एग्रीजीनियस एक गेम-चेंजर है।", name: "जॉन कार्टर", role: "मक्का किसान, आयोवा", avatar: "https://picsum.photos/id/1005/100/100" },
                { quote: "मार्केटप्लेस के माध्यम से अपनी निष्क्रिय भूमि को पट्टे पर देना निर्बाध था। अब मैं एक भूखंड से निष्क्रिय आय अर्जित कर रही हूँ जो बस खाली पड़ा था।", name: "सारा इवांस", role: "भूस्वामी, कैलिफ़ोर्निया", avatar: "https://picsum.photos/id/1027/100/100" },
                { quote: "कीट का पता लगाने की सुविधा ने मेरी टमाटर की फसल को बचाया। इसने मेरे ध्यान में आने से एक हफ्ते पहले ही अगेती झुलसा की पहचान कर ली।", name: "मारिया गार्सिया", role: "जैविक किसान, फ्लोरिडा", avatar: "https://picsum.photos/id/1011/100/100" }
            ]
        },
        footer: {
            brand: "एग्रीजीनियस",
            tagline: "आधुनिक कृषि और भूमि प्रबंधन के लिए AI-संचालित अंतर्दृष्टि।",
            quickLinks: {
                title: "त्वरित लिंक्स",
                links: [
                    { name: "हमारे बारे में", href: "#" },
                    { name: "संपर्क करें", href: "#" },
                    { name: "गोपनीयता नीति", href: "#" },
                    { name: "सामान्य प्रश्न", href: "#" },
                ]
            },
            followUs: { title: "हमें फॉलो करें" },
            newsletter: {
                title: "न्यूज़लेटर",
                description: "नवीनतम खेती युक्तियाँ और मौसम अपडेट प्राप्त करें।",
                placeholder: "आपका ईमेल",
                button: "सब्सक्राइब करें"
            },
            copyright: "© {year} एग्रीजीनियस। सर्वाधिकार सुरक्षित।"
        },
        chatbot: {
            title: "एग्रीबॉट असिस्टेंट",
            initialMessage: "नमस्ते! मैं एग्रीबॉट हूँ। मैं आज आपके खेत में कैसे मदद कर सकता हूँ?",
            placeholder: "एक प्रश्न पूछें...",
            openChat: "चैट खोलें",
            closeChat: "चैट बंद करें",
            inputLabel: "आपका संदेश",
            sendLabel: "संदेश भेजें",
            keywords: {
                greetings: ["नमस्ते", "हाय", "हे"],
                pests: ["टमाटर", "कीट", "रोग", "बीमार", "खराब"],
                weather: ["मौसम", "पूर्वानुमान", "बारिश"],
                land: ["भूमि", "पट्टा", "एकड़", "भूखंड"],
                thanks: ["धन्यवाद", "शुक्रिया"]
            },
            responses: {
                greeting: "नमस्ते! मैं आज आपके खेत में कैसे मदद कर सकता हूँ?",
                pests: "ऐसा लगता है कि आपको कीट या बीमारी की समस्या हो सकती है। आप सामान्य समस्याओं के लिए हमारे कीट पहचान अनुभाग की जांच कर सकते हैं।",
                weather: "आप पृष्ठ के मौसम चेतावनी अनुभाग में विस्तृत, वास्तविक समय की मौसम जानकारी पा सकते हैं।",
                land: "भूमि खोज रहे हैं? हमारा भूमि पट्टा बाज़ार आपकी खोज शुरू करने के लिए एकदम सही जगह है।",
                thanks: "आपका बहुत-बहुत स्वागत है! क्या मैं और कुछ मदद कर सकता हूँ?",
                fallback: "मैं कीट, मौसम और भूमि पट्टे से संबंधित प्रश्नों में मदद कर सकता हूँ। आपके मन में क्या है?"
            }
        },
        dashboard: {
            farmer: "किसान",
            farmerWelcome: "वापसी पर स्वागत है, किसान भाई!",
            farmerSubtitle: "यहाँ आपके खेत की स्थिति का एक वास्तविक समय अवलोकन है।",
        },
        farmSummary: {
            title: "फार्म स्वास्थ्य सारांश",
            loading: "फार्म स्वास्थ्य की गणना हो रही है...",
            error: "फार्म सारांश लोड करने में विफल।",
            yield: "अनुमानित उपज",
            yieldUnit: "टन",
            nutrients: "पोषक तत्व स्तर",
            irrigation: "सिंचाई",
            moisture: "औसत मिट्टी की नमी"
        },
        pestAlert: {
            title: "सक्रिय कीट चेतावनियाँ",
            in: "में",
            severity: "गंभीरता",
            details: "विवरण",
            loading: "सक्रिय खतरों के लिए स्कैनिंग...",
            error: "कीट अलर्ट लोड करने में विफल।",
            noAlerts: "कोई सक्रिय कीट चेतावनी नहीं। आपकी फसलें स्वस्थ दिख रही हैं!",
            mock: {
                crop1: "टमाटर (भूखंड ए)",
                time1: "2 घंटे पहले पता चला",
                crop2: "मक्का (भूखंड सी)",
                time2: "8 घंटे पहले पता चला",
                crop3: "पत्तेदार सब्जियां (ग्रीनहाउस)",
                time3: "कल पता चला",
                crop4: "सोयाबीन (भूखंड बी)",
                time4: "3 दिन पहले पता चला",
                crop5: "आलू (भूखंड डी)",
                time5: "4 दिन पहले पता चला",
            }
        },
        weatherWidget: {
            title: "हाइपरलोकल मौसम",
            yourLocation: "आपका स्थान",
            defaultLocation: "सेंट्रल वैली, सीए",
            loadingFor: "के लिए मौसम लाया जा रहा है",
            loadingLocation: "आपके स्थान तक पहुँच...",
            feelsLike: "महसूस होता है",
            wind: "हवा",
            humidity: "नमी",
            forecast: "पूर्वानुमान",
            conditions: {
                clear: "साफ़ आकाश",
                mainlyClear: "मुख्यतः साफ़",
                rain: "बारिश",
                rainShowers: "बारिश की बौछारें",
                cloudy: "बादल छाए रहेंगे"
            },
            errors: {
                serviceUnavailable: "मौसम डेटा सेवा वर्तमान में अनुपलब्ध है।",
                fetchFailed: "मौसम डेटा प्राप्त करने में विफल।",
                unknown: "एक अज्ञात त्रुटि हुई।",
                geolocationNotSupported: "जियोलोकेशन समर्थित नहीं है। डिफ़ॉल्ट स्थान दिखाया जा रहा है।",
                locationDenied: "स्थान की पहुँच से इनकार कर दिया गया। डिफ़ॉल्ट स्थान दिखाया जा रहा है।",
                noData: "मौसम डेटा प्राप्त नहीं किया जा सका।"
            }
        },
        tasks: {
            title: "कार्य अनुस्मारक",
            loading: "आपके कार्य लोड हो रहे हैं...",
            error: "कार्य लोड करने में विफल।",
            placeholder: "एक नया कार्य जोड़ें...",
            markComplete: "कार्य को पूर्ण के रूप में चिह्नित करें",
            markIncomplete: "कार्य को अपूर्ण के रूप में चिह्नित करें",
            delete: "कार्य हटाएं",
            mock: {
                task1: "भूखंड ए के लिए सिंचाई प्रणाली की जाँच करें",
                task2: "मक्के की फसल में जैविक उर्वरक डालें",
                task3: "टमाटर पर अगेती झुलसा के लिए स्काउट करें",
                task4: "अनाज नमी मीटर को कैलिब्रेट करें",
                task5: "अगले सीजन के लिए नए बीज ऑर्डर करें",
                task6: "पिछले महीने की उपज रिपोर्ट की समीक्षा करें",
                due1: "आज",
                due2: "कल",
                due3: "3 दिनों में",
                due4: "कल"
            }
        },
        yieldPredictionWidget: {
            title: "AI उपज भविष्यवक्ता",
            subtitle: "अपनी फसलों के लिए विस्तृत उपज भविष्यवाणी प्राप्त करने के लिए हमारे AI से चैट करें।",
            initialMessage: "मैं आपकी फसल की उपज का अनुमान लगाने में मदद कर सकता हूँ। आप कौन सी फसल उगा रहे हैं?",
            predictionContext: "{location} के लिए भविष्यवाणी। पिछले साल की कुल वर्षा लगभग {rainfall} मिमी थी।",
            errorEnvData: "स्थान-विशिष्ट पर्यावरणीय डेटा प्राप्त नहीं किया जा सका। सामान्य मॉडल का उपयोग किया जा रहा है।",
            loadingEnvData: "स्थानीय पर्यावरणीय डेटा प्राप्त किया जा रहा है...",
            predictedYield: "अनुमानित उपज",
            yieldRange: "उपज सीमा",
            confidence: "आत्मविश्वास",
            analysis: "विश्लेषण",
            error: "क्षमा करें, मुझे एक त्रुटि का सामना करना पड़ा। कृपया पुनः प्रयास करें या एक नई भविष्यवाणी शुरू करें।",
            typing: "AI सोच रहा है...",
            startNewPrediction: "नई भविष्यवाणी शुरू करें",
            inputPlaceholder: "जैसे, 2 एकड़ में चावल, रेतीली दोमट मिट्टी...",
            feedback: {
                prompt: "क्या यह भविष्यवाणी उपयोगी थी?",
                placeholder: "कोई अतिरिक्त टिप्पणी? (वैकल्पिक)",
                submit: "प्रतिक्रिया भेजें",
                thanks: "आपकी प्रतिक्रिया के लिए धन्यवाद!"
            }
        },
        inventoryWidget: {
            title: "फसल सूची और बिक्री",
            loading: "सूची लोड हो रही है...",
            error: "सूची डेटा लोड करने में विफल।",
            noItems: "अभी तक कोई फसल दर्ज नहीं की गई है। शुरू करने के लिए अपनी पहली फसल जोड़ें।",
            addHarvest: "नई फसल जोड़ें",
            currentStock: "वर्तमान स्टॉक",
            logSale: "बिक्री दर्ज करें",
            salesHistory: "बिक्री का इतिहास",
            noSales: "इस आइटम के लिए अभी तक कोई बिक्री दर्ज नहीं की गई है।",
            // New Dashboard Stats
            totalValue: "कुल सूची मूल्य",
            uniqueCrops: "अद्वितीय फसलें",
            totalRevenue: "कुल बिक्री राजस्व",
            estimatedValue: "अनुमानित मूल्य",
            logSaleInline: "बिक्री दर्ज करें",
            mock: {
                crop1: "टमाटर",
                crop2: "मक्का",
                crop3: "आलू",
                agentName: "एजेंट वर्मा"
            },
            // Blockchain
            verifiedOnBlockchain: "ब्लॉकचेन पर सत्यापित",
            viewProvenance: "उत्पत्ति देखें",
            provenanceModalTitle: "डिजिटल उत्पत्ति प्रमाण पत्र",
            digitalReceiptTitle: "आधिकारिक डिजिटल रसीद",
            scanForDetails: "इस उत्पाद की यात्रा को सत्यापित करने के लिए QR कोड स्कैन करें।",
            harvestDate: "कटाई की तारीख",
            initialQuantity: "प्रारंभिक मात्रा",
            blockchainTxID: "ब्लॉकचेन लेनदेन आईडी",
            supplyChainJourney: "आपूर्ति श्रृंखला यात्रा",
            journeyStep1: "खेत में काटा गया",
            qrCodeData: {
                title: "एग्रीजीनियस उत्पाद सत्यापन",
                crop: "फ़सल",
                harvested: "कटाई की तारीख",
                farm: "फ़ार्म",
                traceId: "ट्रेस आईडी"
            },
            // Add Harvest Modal
            addModalTitle: "एक नई फसल दर्ज करें",
            cropNameLabel: "फसल का नाम",
            cropNamePlaceholder: "जैसे, टमाटर",
            quantityLabel: "प्रारंभिक मात्रा",
            unitLabel: "इकाई",
            units: {
                kg: "किग्रा",
                ton: "टन",
                quintal: "क्विंटल"
            },
            addHarvestButton: "सूची में जोड़ें",
            // Log Sale Modal
            logSaleModalTitle: "के लिए एक बिक्री दर्ज करें",
            quantitySoldLabel: "बेची गई मात्रा",
            pricePerUnitLabel: "प्रति इकाई मूल्य (₹)",
            buyerLabel: "खरीदार",
            buyerPlaceholder: "जैसे, स्थानीय बाजार",
            logSaleButton: "बिक्री रिकॉर्ड करें",
            // B2G
            buyerTypeLabel: "खरीदार का प्रकार",
            privateBuyer: "निजी",
            governmentBuyer: "सरकार",
            procurementIdLabel: "खरीद आईडी",
            procurementIdPlaceholder: "जैसे, GOV-12345",
            agencyNameLabel: "एजेंसी का नाम",
            agencyNamePlaceholder: "जैसे, भारतीय खाद्य निगम",
            verification: {
                verifiedBy: "{agent} द्वारा सत्यापित",
                verifiedOn: "{date} को",
                approveButton: "अनुमोदन दें"
            },
            journey: {
                procuredBy: "{agency} द्वारा खरीदा गया",
                qualityCheck: "गुणवत्ता जांच",
                subsidy: "सब्सिडी",
                status: {
                    pending: "लंबित",
                    pendingVerification: "सत्यापन के लिए लंबित",
                    approved: "स्वीकृत",
                    rejected: "अस्वीकृत",
                    processed: "संसाधित",
                    ineligible: "अयोग्य"
                }
            },
            // General
            close: "बंद करें",
            cancel: "रद्द करें",
            save: "सहेजें",
        },
        coldStorageWidget: {
            title: "कोल्ड स्टोरेज और लॉजिस्टिक्स",
            subtitle: "अपनी फसल के बाद की आपूर्ति श्रृंखला को आसानी से प्रबंधित करें।",
            findStorageButton: "आस-पास स्टोरेज खोजें",
            logisticsTitle: "लॉजिस्टिक्स पार्टनर्स",
            marketPricesTitle: "लाइव बाजार मूल्य",
            callNow: "अभी कॉल करें",
            getDirections: "दिशा-निर्देश प्राप्त करें",
            modal: {
                title: "आस-पास के कोल्ड स्टोरेज",
                capacityLabel: "उपलब्ध क्षमता",
                priceLabel: "कीमत",
                priceUnit: "/टन/माह",
                distanceUnit: "किमी दूर",
                findingLocation: "आपका स्थान ढूंढा जा रहा है...",
                error: "स्थान प्राप्त नहीं किया जा सका। सभी सुविधाएं दिखाई जा रही हैं।",
                noFacilitiesWithinRange: "800 किमी के दायरे में कोई कोल्ड स्टोरेज सुविधा नहीं मिली।"
            },
            facilities: [
                { id: 'cs1', name: "एग्रीकूल सॉल्यूशंस", location: "नासिक, एमएच", lat: 19.9975, lon: 73.7898, capacityTons: 500, pricePerTonPerMonth: 800 },
                { id: 'cs2', name: "फ्रेशकीप स्टोरेज", location: "हापुड़, यूपी", lat: 28.7301, lon: 77.7779, capacityTons: 1200, pricePerTonPerMonth: 750 },
                { id: 'cs3', name: "हिमालयन कोल्ड चेन", location: "शिमला, एचपी", lat: 31.1048, lon: 77.1734, capacityTons: 300, pricePerTonPerMonth: 950 },
                { id: 'cs4', name: "कोस्टल कोल्ड स्टोरेज", location: "पुरी, ओडी", lat: 19.8134, lon: 85.8312, capacityTons: 450, pricePerTonPerMonth: 850 }
            ],
            partners: [
                { id: 'lp1', name: "किसानकनेक्ट ट्रांसपोर्ट", vehicleType: "रेफ्रिजरेटेड ट्रक", contact: "9876543210" },
                { id: 'lp2', name: "एग्रोहॉल लॉजिस्टिक्स", vehicleType: "मल्टी-कमोडिटी कैरियर", contact: "8765432109" },
            ],
            marketPrices: [
                { id: 'mp1', commodity: "टमाटर", price: 2500, change: 'up' },
                { id: 'mp2', commodity: "आलू", price: 1800, change: 'down' },
                { id: 'mp3', commodity: "प्याज", price: 2100, change: 'up' },
                { id: 'mp4', commodity: "गेहूं", price: 2250, change: 'down' },
                { id: 'mp5', commodity: "मक्का", price: 1950, change: 'up' },
                { id: 'mp6', commodity: "सोयाबीन", price: 3100, change: 'down' },
            ]
        },
        governmentSchemesWidget: {
            title: "सरकारी योजनाएं और सब्सिडी",
            subtitle: "अपने खेत के लिए कार्यक्रमों और वित्तीय सहायता की खोज करें।",
            viewDetails: "विवरण देखें",
            applyNow: "अभी आवेदन करें",
            modal: {
                aboutScheme: "योजना के बारे में",
                eligibilityTitle: "पात्रता मानदंड",
                documentsTitle: "आवश्यक दस्तावेज़"
            },
            schemes: [
                {
                    id: 's1',
                    name: "पीएम-किसान योजना",
                    category: "वित्तीय सहायता",
                    description: "सभी भूमिधारक किसान परिवारों को प्रति वर्ष ₹6,000 की आय सहायता प्रदान करता है।",
                    fullDescription: "प्रधानमंत्री किसान सम्मान निधि (पीएम-किसान) भारत सरकार से 100% वित्त पोषण के साथ एक केंद्रीय क्षेत्र की योजना है। यह सभी भूमिधारक किसान परिवारों को तीन समान किस्तों में प्रति वर्ष ₹6,000 की आय सहायता प्रदान करती है।",
                    eligibility: ["एक भारतीय नागरिक होना चाहिए।", "खेती योग्य भूमि का मालिक होना चाहिए।", "कुछ बहिष्करण मानदंड लागू होते हैं (जैसे, संस्थागत भूमिधारक, उच्च आय वाले व्यक्ति)।"],
                    documents: ["आधार कार्ड", "भूमि के कागजात", "बैंक खाते का विवरण"],
                    applyLink: "https://pmkisan.gov.in/"
                },
                {
                    id: 's2',
                    name: "प्रधानमंत्री फसल बीमा योजना (PMFBY)",
                    category: "फसल बीमा",
                    description: "किसी भी अधिसूचित फसल के विफल होने की स्थिति में किसानों को बीमा कवरेज और वित्तीय सहायता।",
                    fullDescription: "पीएमएफबीवाई का उद्देश्य फसल की विफलता के खिलाफ एक व्यापक बीमा कवर प्रदान करना है जिससे किसानों की आय को स्थिर करने में मदद मिलती है। यह बुवाई-पूर्व से लेकर कटाई-पश्चात तक सभी गैर-रोकथाम योग्य प्राकृतिक जोखिमों को कवर करता है।",
                    eligibility: ["अधिसूचित क्षेत्रों में अधिसूचित फसलें उगाने वाले सभी किसान, जिनमें बटाईदार और किरायेदार किसान शामिल हैं, कवरेज के लिए पात्र हैं।"],
                    documents: ["भूमि रिकॉर्ड", "आधार कार्ड", "बैंक पासबुक", "फसल बुवाई प्रमाण पत्र"],
                    applyLink: "https://pmfby.gov.in/"
                },
                {
                    id: 's3',
                    name: "किसान क्रेडिट कार्ड (KCC)",
                    category: "ऋण / क्रेडिट",
                    description: "किसानों को उनकी खेती और अन्य जरूरतों के लिए समय पर ऋण उपलब्ध कराता है।",
                    fullDescription: "केसीसी योजना यह सुनिश्चित करने के लिए शुरू की गई थी कि कृषि, मत्स्य पालन और पशुपालन क्षेत्र में किसानों की ऋण आवश्यकताओं को पूरा किया जा रहा है। यह उन्हें अल्पकालिक ऋण प्राप्त करने में मदद करके और उन्हें उपकरण खरीदने और उनके अन्य खर्चों के लिए एक क्रेडिट सीमा प्रदान करके किया गया था।",
                    eligibility: ["सभी किसान - व्यक्ति/संयुक्त उधारकर्ता जो मालिक कृषक हैं।", "किरायेदार किसान, मौखिक पट्टेदार और बटाईदार।", "किसानों के स्वयं सहायता समूह (एसएचजी) या संयुक्त देयता समूह (जेएलजी)।"],
                    documents: ["पूरा आवेदन पत्र", "पहचान प्रमाण (आधार, पैन, आदि)", "पते का प्रमाण", "भूमि दस्तावेज"],
                    applyLink: "https://www.sbi.co.in/web/agri-rural/agriculture-banking/kisan-credit-card"
                }
            ]
        },
        marketPriceWidget: {
            title: "बाजार मूल्य विश्लेषण और पूर्वानुमान",
            subtitle: "ऐतिहासिक रुझानों का विश्लेषण करें और AI-संचालित मूल्य भविष्यवाणियां प्राप्त करें।",
            selectCommodity: "एक वस्तु का चयन करें",
            historicalPrice: "ऐतिहासिक मूल्य (₹/क्विंटल)",
            commodities: {
                "Tomato": "टमाटर",
                "Wheat": "गेहूं",
                "Potato": "आलू"
            },
            initialMessage: "मैं भविष्य के बाजार मूल्यों का अनुमान लगाने में मदद कर सकता हूँ। आप क्या जानना चाहेंगे?",
            inputPlaceholder: "जैसे, अगले 3 महीनों के लिए पूर्वानुमान?",
            typing: "AI विश्लेषण कर रहा है...",
            error: "क्षमा करें, मैं पूर्वानुमान नहीं बना सका। कृपया पुनः प्रयास करें।",
            forecastResult: "AI मूल्य पूर्वानुमान",
            predictedRange: "अनुमानित सीमा",
            confidence: "आत्मविश्वास",
            analysis: "विश्लेषण",
            historicalData: {
                "Tomato": [ { "date": "जन", "price": 2200 }, { "date": "फ़र", "price": 2400 }, { "date": "मार्च", "price": 2100 }, { "date": "अप्रै", "price": 2500 }, { "date": "मई", "price": 2800 }, { "date": "जून", "price": 3100 }, { "date": "जुला", "price": 3500 }, { "date": "अग", "price": 3200 }, { "date": "सितं", "price": 2900 }, { "date": "अक्टू", "price": 2600 }, { "date": "नवं", "price": 2400 }, { "date": "दिसं", "price": 2700 } ],
                "Wheat": [ { "date": "जन", "price": 2050 }, { "date": "फ़र", "price": 2080 }, { "date": "मार्च", "price": 2100 }, { "date": "अप्रै", "price": 2150 }, { "date": "मई", "price": 2200 }, { "date": "जून", "price": 2250 }, { "date": "जुला", "price": 2230 }, { "date": "अग", "price": 2200 }, { "date": "सितं", "price": 2180 }, { "date": "अक्टू", "price": 2160 }, { "date": "नवं", "price": 2120 }, { "date": "दिसं", "price": 2140 } ],
                "Potato": [ { "date": "जन", "price": 1500 }, { "date": "फ़र", "price": 1400 }, { "date": "मार्च", "price": 1600 }, { "date": "अप्रै", "price": 1700 }, { "date": "मई", "price": 1650 }, { "date": "जून", "price": 1800 }, { "date": "जुला", "price": 1900 }, { "date": "अग", "price": 1850 }, { "date": "सितं", "price": 1750 }, { "date": "अक्टू", "price": 1600 }, { "date": "नवं", "price": 1550 }, { "date": "दिसं", "price": 1650 } ]
            }
        }
    },
    or: {
        header: {
            brand: "ଏଗ୍ରିଜିନିୟସ୍",
            navLinks: [
                { name: 'ହୋମ୍', href: '#home' },
                { name: 'ବୈଶିଷ୍ଟ୍ୟ', href: '#features' },
                { name: 'ବଜାର', href: '#leasing' },
                { name: 'ପ୍ରଶଂସାପତ୍ର', href: '#testimonials' },
            ],
            login: "ଲଗ୍ ଇନ୍",
            logout: "ଲଗ୍ ଆଉଟ୍",
        },
        hero: {
            title: "AI ସହିତ ସ୍ମାର୍ଟ ଚାଷ",
            subtitle: "ଉତ୍ପାଦନ ବଢାନ୍ତୁ, ବିପଦ ଚିହ୍ନଟ କରନ୍ତୁ, ଜମି ଲିଜ୍ ଦିଅନ୍ତୁ",
            ctaGetStarted: "ଆରମ୍ଭ କରନ୍ତୁ",
        },
        publicStockTracker: {
            title: "ରାଜ୍ୟ-ୱାରୀ ସାର୍ବଜନୀନ ଖାଦ୍ୟ ଷ୍ଟକ୍",
            subtitle: "ସାର୍ବଜନୀନ ଖାଦ୍ୟ ସୁରକ୍ଷା ସୁନିଶ୍ଚିତ କରିବା ପାଇଁ ଭାରତର ଅତ୍ୟାବଶ୍ୟକ ସାମଗ୍ରୀ ଭଣ୍ଡାରର ଏକ ସ୍ୱଚ୍ଛ, ବାସ୍ତବ-ସମୟ ଦୃଶ୍ୟ।",
            selectStatePrompt: "ଷ୍ଟକ୍ ସ୍ତର ଦେଖିବା ପାଇଁ ଏକ ରାଜ୍ୟ ଚୟନ କରନ୍ତୁ",
            verified: "ବ୍ଲକଚେନରେ ସତ୍ୟାପିତ",
            lastUpdated: "ଶେଷ ଅଦ୍ୟତନ",
            status: "ସ୍ଥିତି",
            stateWiseStockData: [
                {
                    stateName: "ପଞ୍ଜାବ",
                    commodities: [
                        { name: "ଗହମ", stock: 8.5, unit: "ନିୟୁତ ଟନ୍", status: "ସ୍ଥିର" },
                        { name: "ଚାଉଳ", stock: 5.2, unit: "ନିୟୁତ ଟନ୍", status: "ସ୍ଥିର" },
                        { name: "ଡାଲି", stock: 0.8, unit: "ନିୟୁତ ଟନ୍", status: "ପର୍ଯ୍ୟାପ୍ତ" },
                        { name: "ରାନ୍ଧିବା ତେଲ", stock: 0.3, unit: "ନିୟୁତ ଟନ୍", status: "ପର୍ଯ୍ୟାପ୍ତ" },
                    ]
                },
                {
                    stateName: "ଓଡ଼ିଶା",
                    commodities: [
                        { name: "ଚାଉଳ", stock: 4.1, unit: "ନିୟୁତ ଟନ୍", status: "ସ୍ଥିର" },
                        { name: "ଡାଲି", stock: 1.2, unit: "ନିୟୁତ ଟନ୍", status: "ସ୍ଥିର" },
                        { name: "ଗହମ", stock: 0.5, unit: "ନିୟୁତ ଟନ୍", status: "ପର୍ଯ୍ୟାପ୍ତ" },
                        { name: "ରାନ୍ଧିବା ତେଲ", stock: 0.4, unit: "ନିୟୁତ ଟନ୍", status: "ପର୍ଯ୍ୟାପ୍ତ" },
                    ]
                },
                {
                    stateName: "ମହାରାଷ୍ଟ୍ର",
                    commodities: [
                        { name: "ଡାଲି", stock: 2.5, unit: "ନିୟୁତ ଟନ୍", status: "ସ୍ଥିର" },
                        { name: "ଗହମ", stock: 3.1, unit: "ନିୟୁତ ଟନ୍", status: "ସ୍ଥିର" },
                        { name: "ଚାଉଳ", stock: 2.9, unit: "ନିୟୁତ ଟନ୍", status: "ପର୍ଯ୍ୟାପ୍ତ" },
                        { name: "ରାନ୍ଧିବା ତେଲ", stock: 0.9, unit: "ନିୟୁତ ଟନ୍", status: "ପର୍ଯ୍ୟାପ୍ତ" },
                    ]
                },
                {
                    stateName: "ପଶ୍ଚିମବଙ୍ଗ",
                    commodities: [
                        { name: "ଚାଉଳ", stock: 6.8, unit: "ନିୟୁତ ଟନ୍", status: "ସ୍ଥିର" },
                        { name: "ଡାଲି", stock: 1.5, unit: "ନିୟୁତ ଟନ୍", status: "ପର୍ଯ୍ୟାପ୍ତ" },
                        { name: "ଗହମ", stock: 1.2, unit: "ନିୟୁତ ଟନ୍", status: "ପର୍ଯ୍ୟାପ୍ତ" },
                        { name: "ରାନ୍ଧିବା ତେଲ", stock: 0.7, unit: "ନିୟୁତ ଟନ୍", status: "ପର୍ଯ୍ୟାପ୍ତ" },
                    ]
                }
            ]
        },
        yieldPrediction: {
            title: "AI-ଚାଳିତ ଫାର୍ମ ଇଣ୍ଟେଲିଜେନ୍ସ",
            subtitle: "ଆପଣଙ୍କ ଫାର୍ମର ସମ୍ଭାବନା ଏବଂ ଲାଭକୁ ବୃଦ୍ଧି କରିବା ପାଇଁ କାର୍ଯ୍ୟକ୍ଷମ ଅନ୍ତର୍ଦୃଷ୍ଟି ପାଆନ୍ତୁ।",
            cards: [
                { title: "ଅନୁମାନିତ ଉତ୍ପାଦନ", value: "୧୨୦ ଟନ୍", description: "ପ୍ରଚଳିତ ତଥ୍ୟ ଆଧାରରେ ଆଗାମୀ ଋତୁ ପାଇଁ ପ୍ରକଳ୍ପିତ ଅମଳ।" },
                { title: "ମୃତ୍ତିକା ସ୍ୱାସ୍ଥ୍ୟ", value: "୮.୨/୧୦", description: "ସାମଗ୍ରିକ ମୃତ୍ତିକା ଗୁଣବତ୍ତା ସ୍କୋର, ପୋଷକ ସ୍ତର ଏବଂ ଆର୍ଦ୍ରତା ସୂଚାଉଛି।" },
                { title: "ଫସଲ ଉପଯୁକ୍ତତା", value: "ସୋୟାବିନ୍", description: "ଆପଣଙ୍କ ନିର୍ଦ୍ଦିଷ୍ଟ ମାଟି ଏବଂ ପାଣିପାଗ ଅବସ୍ଥା ପାଇଁ ସର୍ବୋତ୍ତମ ଫସଲ ସୁପାରିଶ।" }
            ],
            chartTitle: "ଫସଲ ଉପଯୁକ୍ତତା ଡ୍ୟାସବୋର୍ଡ",
            chartBarLabel: "ଉପଯୁକ୍ତତା ସ୍କୋର (%)",
            yieldData: [
                { name: 'ମକା', suitability: 85, soil: 'ଦୋରସା' },
                { name: 'ଗହମ', suitability: 78, soil: 'ମଟାଳ' },
                { name: 'ସୋୟାବିନ୍', suitability: 92, soil: 'ପଟୁ' },
                { name: 'ଟମାଟୋ', suitability: 88, soil: 'ବାଲିଆ' },
                { name: 'ଆଳୁ', suitability: 75, soil: 'ପିଟି' },
            ],
        },
        pestDetection: {
            title: "AI-ଚାଳିତ କୀଟ ଏବଂ ରୋଗ ଚିହ୍ନଟ",
            subtitle: "ଏକ ଉଦ୍ଭିଦ ପତ୍ରର ଏକ ଚିତ୍ର ଅପଲୋଡ୍ କରନ୍ତୁ, ଏବଂ ଆମର AI ସମ୍ଭାବ୍ୟ ରୋଗ ଚିହ୍ନଟ କରିବ ଏବଂ ସମାଧାନର ସୁପାରିଶ କରିବ।",
            uploadTitle: "ଏକ ଚିତ୍ର ଅପଲୋଡ୍ କରନ୍ତୁ",
            uploadPrompt: "ଫସଲ ପତ୍ରର ଏକ ଚିତ୍ର ଏଠାରେ ଡ୍ରାଗ୍ ଏବଂ ଡ୍ରପ୍ କରନ୍ତୁ, କିମ୍ବା ଏକ ଫାଇଲ୍ ବାଛିବା ପାଇଁ କ୍ଲିକ୍ କରନ୍ତୁ",
            analyzingButton: "ବିଶ୍ଳେଷଣ କରାଯାଉଛି...",
            analyzeButton: "ଉଦ୍ଭିଦ ସ୍ୱାସ୍ଥ୍ୟ ବିଶ୍ଳେଷଣ କରନ୍ତୁ",
            clearButton: "ଚିତ୍ର ସଫା କରନ୍ତୁ",
            newAnalysisButton: "ନୂଆ ବିଶ୍ଳେଷଣ ଆରମ୍ଭ କରନ୍ତୁ",
            analysisResultTitle: "ବିଶ୍ଳେଷଣ ଫଳାଫଳ",
            diseaseLabel: "ଚିହ୍ନଟ ହୋଇଥିବା ରୋଗ",
            cropLabel: "ଫସଲ ପ୍ରକାର",
            confidenceLabel: "ଆତ୍ମବିଶ୍ୱାସ",
            solutionLabel: "ସୁପାରିଶ କରାଯାଇଥିବା ସମାଧାନ",
            rotationLabel: "ଫସଲ ଚକ୍ର ପରାମର୍ଶ",
            errorTitle: "ବିଶ୍ଳେଷଣ ବିଫଳ",
            errorGeneric: "ବିଶ୍ଳେଷଣ ସମୟରେ ଏକ ତ୍ରୁଟି ଦେଖାଗଲା। ଦୟାକରି ଏକ ସ୍ପଷ୍ଟ, ଭଲ ଆଲୋକିତ ଚିତ୍ର ସହିତ ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ।",
            errorFileSize: "ଫାଇଲ୍ ବହୁତ ବଡ଼ ଅଛି। ଦୟାକରି 4MB ରୁ କମ୍ ଏକ ଚିତ୍ର ଅପଲୋଡ୍ କରନ୍ତୁ।",
            errorFileType: "ଅବୈଧ ଫାଇଲ୍ ପ୍ରକାର। ଦୟାକରି ଏକ JPEG, PNG, କିମ୍ବା WEBP ଚିତ୍ର ଅପଲୋଡ୍ କରନ୍ତୁ।"
        },
        weatherAlert: {
            title: "ବାସ୍ତବ-ସମୟ ପାଣିପାଗ ସତର୍କତା",
            subtitle: "ଆପଣଙ୍କ ସ୍ଥାନ ପାଇଁ ହାଇପରଲୋକାଲ୍ ପୂର୍ବାନୁମାନ ଏବଂ ଗୁରୁତ୍ୱପୂର୍ଣ୍ଣ ସତର୍କତା ସହିତ ପରିବର୍ତ୍ତିତ ପରିସ୍ଥିତିରୁ ଆଗରେ ରୁହନ୍ତୁ।",
            currentWeatherFor: "ପାଇଁ ବର୍ତ୍ତମାନ ପାଣିପାଗ:",
            feelsLike: "ଅନୁଭବ ହୁଏ",
            precipitation: "ବୃଷ୍ଟିପାତ",
            humidity: "ଆର୍ଦ୍ରତା",
            activeAlerts: "ସକ୍ରିୟ ସତର୍କତା",
            loading: "ପାଣିପାଗ ତଥ୍ୟ ଅଣାଯାଉଛି...",
            error: "ପାଣିପାଗ ତଥ୍ୟ ପାଇବାରେ ଅସମର୍ଥ। ଦୟାକରି ପରେ ଚେଷ୍ଟା କରନ୍ତୁ।",
            yourLocation: "ଆପଣଙ୍କ ସ୍ଥାନ",
            defaultLocation: "ଭୁବନେଶ୍ୱର, IN",
            conditions: {
                clear: "ସ୍ୱଚ୍ଛ ଆକାଶ",
                mainlyClear: "ମୁଖ୍ୟତଃ ସ୍ୱଚ୍ଛ",
                cloudy: "ମେଘୁଆ",
                rain: "ବର୍ଷା",
                rainShowers: "ବର୍ଷା ଧାରା",
            },
            alerts: {
                noAlerts: "ଆଗାମୀ ୨୪ ଘଣ୍ଟା ପାଇଁ କୌଣସି ଗୁରୁତ୍ୱପୂର୍ଣ୍ଣ ସତର୍କତା ନାହିଁ।",
                rainTitle: "ବର୍ଷା ଆଶା କରାଯାଏ:",
                rainDescription: "ଆସନ୍ତାକାଲି ବର୍ଷାର ଅଧିକ ସମ୍ଭାବନା। ଯନ୍ତ୍ରପାତି ସୁରକ୍ଷିତ କରନ୍ତୁ ଏବଂ ଜଳ ନିଷ୍କାସନ ଯାଞ୍ଚ କରନ୍ତୁ।",
                heatTitle: "ଗ୍ରୀଷ୍ମ ପ୍ରବାହ ପରାମର୍ଶ:",
                heatDescription: "ଆସନ୍ତାକାଲି ଅଧିକ ତାପମାତ୍ରା ଆଶା କରାଯାଏ। ଫସଲ ପାଇଁ ପର୍ଯ୍ୟାପ୍ତ ଜଳସେଚନ ସୁନିଶ୍ଚିତ କରନ୍ତୁ।"
            }
        },
        landLeasing: {
            title: "ଜମି ଲିଜ୍ ବଜାର",
            subtitle: "ଆପଣଙ୍କ ପରବର୍ତ୍ତୀ ଅମଳ ପାଇଁ ସଠିକ୍ ପ୍ଲଟ୍ ଖୋଜନ୍ତୁ। ଆପଣଙ୍କ ନିକଟବର୍ତ୍ତୀ ଜମି ମାଲିକଙ୍କ ସହିତ ସିଧାସଳଖ ଯୋଗାଯୋଗ କରନ୍ତୁ।",
            useMyLocation: "ମୋର ଅବସ୍ଥାନ ବ୍ୟବହାର କରନ୍ତୁ",
            findingLocation: "ଆପଣଙ୍କ ଅବସ୍ଥାନ ଖୋଜାଯାଉଛି...",
            locationUpdated: "ଅବସ୍ଥାନ ଅଦ୍ୟତନ ହେଲା!",
            searchPlaceholder: "ସହର, ରାଜ୍ୟ, କିମ୍ବା ଜିପ୍ କୋଡ୍ ପ୍ରବେଶ କରନ୍ତୁ...",
            filters: {
                size: "ଜମି ଆକାର",
                price: "ମୂଲ୍ୟ ସୀମା",
                soil: "ମାଟି ପ୍ରକାର",
                any: "ଯେକୌଣସି",
            },
            sizeOptions: {
                "any": "ଯେକୌଣସି ଆକାର",
                "<5": "< 5 ଏକର",
                "5-20": "5-20 ଏକର",
                ">20": "> 20 ଏକର"
            },
            priceOptions: {
                "any": "ଯେକୌଣସି ମୂଲ୍ୟ",
                "<500": "< ₹500/ବର୍ଷ",
                "500-1000": "₹500 - ₹1000/ବର୍ଷ",
                ">1000": "> ₹1000/ବର୍ଷ"
            },
            soilOptions: {
                "any": "ଯେକୌଣସି ମାଟି",
                "Loamy": "ଦୋରସା",
                "Sandy": "ବାଲିଆ",
                "Clay": "ମଟାଳ",
                "Silt": "ପଟୁ"
            },
            card: {
                acres: "ଏକର",
                priceUnit: "/ଏକର/ବର୍ଷ",
                soilType: "ମାଟି ପ୍ରକାର",
                verified: "ସତ୍ୟାପିତ",
                viewDetails: "ବିବରଣୀ ଦେଖନ୍ତୁ",
                away: "ଦୂରରେ"
            },
            noResults: "ଆପଣଙ୍କ ମାନଦଣ୍ଡ ସହିତ ମେଳ ଖାଉଥିବା କୌଣସି ଜମି ତାଲିକା ନାହିଁ।",
            noResultsHint: "ଆପଣଙ୍କ ଫିଲ୍ଟର୍ ସଜାଡ଼ିବାକୁ ଚେଷ୍ଟା କରନ୍ତୁ କିମ୍ବା ସର୍ଚ୍ଚ ଅଞ୍ଚଳ ବଦଳାନ୍ତୁ।",
            noResultsHintWithLocation: "ଆପଣଙ୍କ ଫିଲ୍ଟର୍ ସଜାଡ଼ିବାକୁ ଚେଷ୍ଟା କରନ୍ତୁ। ଆମେ ୬୦୦ କିମି ବ୍ୟାସାର୍ଦ୍ଧ ମଧ୍ୟରେ ପ୍ଲଟ୍ ଦେଖାଉଛୁ।",
            error: "ଆପଣଙ୍କ ଅବସ୍ଥାନ ପାଇବାରେ ଅସମର୍ଥ। ଦୟାକରି ସର୍ଚ୍ଚ ବାର୍ ବ୍ୟବହାର କରନ୍ତୁ କିମ୍ବା ଅବସ୍ଥାନ ଅନୁମତି ଦିଅନ୍ତୁ।",
            geolocationNotSupported: "ଆପଣଙ୍କ ବ୍ରାଉଜର୍ ଦ୍ୱାରା ଜିଓଲୋକେସନ୍ ସମର୍ଥିତ ନୁହେଁ।"
        },
        testimonials: {
            title: "ଆମ ସମ୍ପ୍ରଦାୟରୁ ସଫଳତାର କାହାଣୀ",
            subtitle: "ଶୁଣନ୍ତୁ କିପରି ଏଗ୍ରିଜିନିୟସ୍ ଦେଶବ୍ୟାପୀ ଚାଷ ଏବଂ ଜମି ପରିଚାଳନାକୁ ପରିବର୍ତ୍ତନ କରୁଛି।",
            testimonialData: [
                { quote: "ଅମଳ ପୂର୍ବାନୁମାନଗୁଡିକ ଅବିଶ୍ୱସନୀୟ ଭାବରେ ସଠିକ୍ ଥିଲା। ମୁଁ ଏହି ଋତୁରେ ମୋର ମକା ଅମଳ ୨୦% ବୃଦ୍ଧି କରିଛି! ଏଗ୍ରିଜିନିୟସ୍ ଏକ ଗେମ୍-ଚେଞ୍ଜର୍।", name: "ଜନ୍ କାର୍ଟର୍", role: "ମକା ଚାଷୀ, ଆଇଓବା", avatar: "https://picsum.photos/id/1005/100/100" },
                { quote: "ବଜାର ମାଧ୍ୟମରେ ମୋର ଅବ୍ୟବହୃତ ଜମି ଲିଜ୍ ଦେବା ସହଜ ଥିଲା। ମୁଁ ବର୍ତ୍ତମାନ ଏକ ପ୍ଲଟରୁ ନିଷ୍କ୍ରିୟ ଆୟ କରୁଛି ଯାହା କେବଳ ଖାଲି ପଡିଥିଲା।", name: "ସାରା ଇଭାନ୍ସ", role: "ଜମି ମାଲିକ, କାଲିଫର୍ଣ୍ଣିଆ", avatar: "https://picsum.photos/id/1027/100/100" },
                { quote: "କୀଟ ଚିହ୍ନଟ ବୈଶିଷ୍ଟ୍ୟ ମୋର ଟମାଟୋ ଫସଲକୁ ବଞ୍ଚାଇଲା। ଏହା ମୋ ନଜରକୁ ଆସିବାର ଏକ ସପ୍ତାହ ପୂର୍ବରୁ ଆର୍ଲି ବ୍ଲାଇଟ୍ ଚିହ୍ନଟ କରିଥିଲା।", name: "ମାରିଆ ଗାର୍ସିଆ", role: "ଜୈବିକ ଚାଷୀ, ଫ୍ଲୋରିଡା", avatar: "https://picsum.photos/id/1011/100/100" }
            ]
        },
        footer: {
            brand: "ଏଗ୍ରିଜିନିୟସ୍",
            tagline: "ଆଧୁନିକ କୃଷି ଏବଂ ଜମି ପରିଚାଳନା ପାଇଁ AI-ଚାଳିତ ଅନ୍ତର୍ଦୃଷ୍ଟି।",
            quickLinks: {
                title: "ଶୀଘ୍ର ଲିଙ୍କ୍",
                links: [
                    { name: "ଆମ ବିଷୟରେ", href: "#" },
                    { name: "ଯୋଗାଯୋଗ", href: "#" },
                    { name: "ଗୋପନୀୟତା ନୀତି", href: "#" },
                    { name: "ପ୍ରଶ୍ନୋତ୍ତର", href: "#" },
                ]
            },
            followUs: { title: "ଆମକୁ ଅନୁସରଣ କରନ୍ତୁ" },
            newsletter: {
                title: "ନ୍ୟୁଜ୍ଲେଟର୍",
                description: "ନୂତନ ଚାଷ ଟିପ୍ସ ଏବଂ ପାଣିପାଗ ଅଦ୍ୟତନ ପାଆନ୍ତୁ।",
                placeholder: "ଆପଣଙ୍କ ଇମେଲ୍",
                button: "ସବସ୍କ୍ରାଇବ୍ କରନ୍ତୁ"
            },
            copyright: "© {year} ଏଗ୍ରିଜିନିୟସ୍। ସର୍ବସ୍ୱତ୍ୱ ସଂରକ୍ଷିତ।"
        },
        chatbot: {
            title: "ଏଗ୍ରିବଟ୍ ସହାୟକ",
            initialMessage: "ନମସ୍କାର! ମୁଁ ଏଗ୍ରିବଟ୍। ଆଜି ମୁଁ ଆପଣଙ୍କ ଫାର୍ମରେ କିପରି ସାହାଯ୍ୟ କରିପାରିବି?",
            placeholder: "ଏକ ପ୍ରଶ୍ନ ପଚାରନ୍ତୁ...",
            openChat: "ଚାଟ୍ ଖୋଲନ୍ତୁ",
            closeChat: "ଚାଟ୍ ବନ୍ଦ କରନ୍ତୁ",
            inputLabel: "ଆପଣଙ୍କ ବାର୍ତ୍ତା",
            sendLabel: "ବାର୍ତ୍ତା ପଠାନ୍ତୁ",
            keywords: {
                greetings: ["ନମସ୍କାର", "ହାଏ", "ହେ"],
                pests: ["ଟମାଟୋ", "କୀଟ", "ରୋଗ", "ଅସୁସ୍ଥ", "ଖରାପ"],
                weather: ["ପାଣିପାଗ", "ପୂର୍ବାନୁମାନ", "ବର୍ଷା"],
                land: ["ଜମି", "ଲିଜ୍", "ଏକର", "ପ୍ଲଟ୍"],
                thanks: ["ଧନ୍ୟବାଦ"]
            },
            responses: {
                greeting: "ନମସ୍କାର! ଆଜି ମୁଁ ଆପଣଙ୍କ ଫାର୍ମରେ କିପରି ସାହାଯ୍ୟ କରିପାରିବି?",
                pests: "ଏହା ଶୁଣିବାକୁ ଲାଗୁଛି ଯେ ଆପଣଙ୍କର କୀଟ କିମ୍ବା ରୋଗ ସମସ୍ୟା ହୋଇପାରେ। ସାଧାରଣ ସମସ୍ୟା ପାଇଁ ଆପଣ ଆମର କୀଟ ଚିହ୍ନଟ ବିଭାଗ ଯାଞ୍ଚ କରିପାରିବେ।",
                weather: "ଆପଣ ପୃଷ୍ଠାର ପାଣିପାଗ ସତର୍କତା ବିଭାଗରେ ବିସ୍ତୃତ, ବାସ୍ତବ-ସମୟ ପାଣିପାଗ ସୂଚନା ପାଇପାରିବେ।",
                land: "ଜମି ଖୋଜୁଛନ୍ତି କି? ଆମର ଜମି ଲିଜ୍ ବଜାର ଆପଣଙ୍କ ସନ୍ଧାନ ଆରମ୍ଭ କରିବା ପାଇଁ ସର୍ବୋତ୍ତମ ସ୍ଥାନ।",
                thanks: "ଆପଣଙ୍କୁ ବହୁତ ସ୍ୱାଗତ! ମୁଁ ଆଉ କିଛି ସାହାଯ୍ୟ କରିପାରିବି କି?",
                fallback: "ମୁଁ କୀଟ, ପାଣିପାଗ, ଏବଂ ଜମି ଲିଜ୍ ସମ୍ବନ୍ଧୀୟ ପ୍ରଶ୍ନରେ ସାହାଯ୍ୟ କରିପାରିବି। ଆପଣଙ୍କ ମନରେ କ'ଣ ଅଛି?"
            }
        },
        dashboard: {
            farmer: "ଚାଷୀ",
            farmerWelcome: "ଫେରି ଆସିବାକୁ ସ୍ୱାଗତ, ଚାଷୀ ଭାଇ!",
            farmerSubtitle: "ଏଠାରେ ଆପଣଙ୍କ ଫାର୍ମର ସ୍ଥିତିର ଏକ ବାସ୍ତବ-ସମୟ ସମୀକ୍ଷା।",
        },
        farmSummary: {
            title: "ଫାର୍ମ ସ୍ୱାସ୍ଥ୍ୟ ସାରାଂଶ",
            loading: "ଫାର୍ମ ସ୍ୱାସ୍ଥ୍ୟ ଗଣନା କରାଯାଉଛି...",
            error: "ଫାର୍ମ ସାରାଂଶ ଲୋଡ୍ କରିବାରେ ବିଫଳ।",
            yield: "ଅନୁମାନିତ ଉତ୍ପାଦନ",
            yieldUnit: "ଟନ୍",
            nutrients: "ପୋଷକ ସ୍ତର",
            irrigation: "ଜଳସେଚନ",
            moisture: "ହାରାହାରି ମୃତ୍ତିକା ଆର୍ଦ୍ରତା"
        },
        pestAlert: {
            title: "ସକ୍ରିୟ କୀଟ ସତର୍କତା",
            in: "ରେ",
            severity: "ଗମ୍ଭୀରତା",
            details: "ବିବରଣୀ",
            loading: "ସକ୍ରିୟ ବିପଦ ପାଇଁ ସ୍କାନିଂ...",
            error: "କୀଟ ସତର୍କତା ଲୋଡ୍ କରିବାରେ ବିଫଳ।",
            noAlerts: "କୌଣସି ସକ୍ରିୟ କୀଟ ସତର୍କତା ନାହିଁ। ଆପଣଙ୍କ ଫସଲ ସୁସ୍ଥ ଦେଖାଯାଉଛି!",
            mock: {
                crop1: "ଟମାଟୋ (ପ୍ଲଟ୍ A)",
                time1: "୨ ଘଣ୍ଟା ପୂର୍ବରୁ ଚିହ୍ନଟ",
                crop2: "ମକା (ପ୍ଲଟ୍ C)",
                time2: "୮ ଘଣ୍ଟା ପୂର୍ବରୁ ଚିହ୍ନଟ",
                crop3: "ପତ୍ରଯୁକ୍ତ ସବୁଜ (ଗ୍ରୀନହାଉସ୍)",
                time3: "ଗତକାଲି ଚିହ୍ନଟ",
                crop4: "ସୋୟାବିନ୍ (ପ୍ଲଟ୍ B)",
                time4: "୩ ଦିନ ପୂର୍ବରୁ ଚିହ୍ନଟ",
                crop5: "ଆଳୁ (ପ୍ଲଟ୍ D)",
                time5: "୪ ଦିନ ପୂର୍ବରୁ ଚିହ୍ନଟ",
            }
        },
        weatherWidget: {
            title: "ହାଇପରଲୋକାଲ୍ ପାଣିପାଗ",
            yourLocation: "ଆପଣଙ୍କ ସ୍ଥାନ",
            defaultLocation: "ସେଣ୍ଟ୍ରାଲ୍ ଭ୍ୟାଲି, CA",
            loadingFor: "ପାଇଁ ପାଣିପାଗ ଅଣାଯାଉଛି",
            loadingLocation: "ଆପଣଙ୍କ ସ୍ଥାନକୁ ପ୍ରବେଶ କରୁଛି...",
            feelsLike: "ଅନୁଭବ ହୁଏ",
            wind: "ପବନ",
            humidity: "ଆର୍ଦ୍ରତା",
            forecast: "ପୂର୍ବାନୁମାନ",
            conditions: {
                clear: "ସ୍ୱଚ୍ଛ ଆକାଶ",
                mainlyClear: "ମୁଖ୍ୟତଃ ସ୍ୱଚ୍ଛ",
                rain: "ବର୍ଷା",
                rainShowers: "ବର୍ଷା ଧାରା",
                cloudy: "ମେଘୁଆ"
            },
            errors: {
                serviceUnavailable: "ପାଣିପାଗ ତଥ୍ୟ ସେବା ବର୍ତ୍ତମାନ ଅନୁପଲବ୍ଧ।",
                fetchFailed: "ପାଣିପାଗ ତଥ୍ୟ ପାଇବାରେ ବିଫଳ।",
                unknown: "ଏକ ଅଜ୍ଞାତ ତ୍ରୁଟି ଘଟିଲା।",
                geolocationNotSupported: "ଜିଓଲୋକେସନ୍ ସମର୍ଥିତ ନୁହେଁ। ଡିଫଲ୍ଟ ସ୍ଥାନ ଦେଖାଉଛି।",
                locationDenied: "ସ୍ଥାନ ପ୍ରବେଶ ଅଗ୍ରାହ୍ୟ କରାଗଲା। ଡିଫଲ୍ଟ ସ୍ଥାନ ଦେଖାଉଛି।",
                noData: "ପାଣିପାଗ ତଥ୍ୟ ପାଇବାରେ ଅସମର୍ଥ।"
            }
        },
        tasks: {
            title: "କାର୍ଯ୍ୟ ସ୍ମାରକ",
            loading: "ଆପଣଙ୍କ କାର୍ଯ୍ୟ ଲୋଡ୍ ହେଉଛି...",
            error: "କାର୍ଯ୍ୟ ଲୋଡ୍ କରିବାରେ ବିଫଳ।",
            placeholder: "ଏକ ନୂଆ କାର୍ଯ୍ୟ ଯୋଗ କରନ୍ତୁ...",
            markComplete: "କାର୍ଯ୍ୟକୁ ସମ୍ପୂର୍ଣ୍ଣ ଭାବରେ ଚିହ୍ନିତ କରନ୍ତୁ",
            markIncomplete: "କାର୍ଯ୍ୟକୁ ଅସମ୍ପୂର୍ଣ୍ଣ ଭାବରେ ଚିହ୍ନିତ କରନ୍ତୁ",
            delete: "କାର୍ଯ୍ୟ ବିଲୋପ କରନ୍ତୁ",
            mock: {
                task1: "ପ୍ଲଟ୍ A ପାଇଁ ଜଳସେଚନ ପ୍ରଣାଳୀ ଯାଞ୍ଚ କରନ୍ତୁ",
                task2: "ମକା ଫସଲରେ ଜୈବିକ ସାର ପ୍ରୟୋଗ କରନ୍ତୁ",
                task3: "ଟମାଟୋରେ ଆର୍ଲି ବ୍ଲାଇଟ୍ ପାଇଁ ସ୍କାଉଟ୍ କରନ୍ତୁ",
                task4: "ଶସ୍ୟ ଆର୍ଦ୍ରତା ମିଟରକୁ କାଲିବ୍ରେଟ୍ କରନ୍ତୁ",
                task5: "ପରବର୍ତ୍ତୀ ଋତୁ ପାଇଁ ନୂଆ ବିହନ ଅର୍ଡର କରନ୍ତୁ",
                task6: "ଗତ ମାସର ଅମଳ ରିପୋର୍ଟ ସମୀକ୍ଷା କରନ୍ତୁ",
                due1: "ଆଜି",
                due2: "ଆସନ୍ତାକାଲି",
                due3: "୩ ଦିନରେ",
                due4: "ଗତକାଲି"
            }
        },
        yieldPredictionWidget: {
            title: "AI ଅମଳ ଭବିଷ୍ୟବକ୍ତା",
            subtitle: "ଆପଣଙ୍କ ଫସଲ ପାଇଁ ଏକ ବିସ୍ତୃତ ଅମଳ ପୂର୍ବାନୁମାନ ପାଇବା ପାଇଁ ଆମର AI ସହିତ ଚାଟ୍ କରନ୍ତୁ।",
            initialMessage: "ମୁଁ ଆପଣଙ୍କ ଫସଲ ଅମଳର ପୂର୍ବାନୁମାନ କରିବାରେ ସାହାଯ୍ୟ କରିପାରିବି। ଆପଣ କେଉଁ ଫସଲ ଚାଷ କରୁଛନ୍ତି?",
            predictionContext: "{location} ପାଇଁ ପୂର୍ବାନୁମାନ। ଗତ ବର୍ଷର ମୋଟ ବୃଷ୍ଟିପାତ ପ୍ରାୟ {rainfall} ମିମି ଥିଲା।",
            errorEnvData: "ସ୍ଥାନ-ନିର୍ଦ୍ଦିଷ୍ଟ ପରିବେଶ ତଥ୍ୟ ପାଇବାରେ ଅସମର୍ଥ। ସାଧାରଣ ମଡେଲ୍ ବ୍ୟବହାର କରାଯାଉଛି।",
            loadingEnvData: "ସ୍ଥାନୀୟ ପରିବେଶ ତଥ୍ୟ ଅଣାଯାଉଛି...",
            predictedYield: "ଅନୁମାନିତ ଅମଳ",
            yieldRange: "ଅମଳ ସୀମା",
            confidence: "ଆତ୍ମବିଶ୍ୱାସ",
            analysis: "ବିଶ୍ଳେଷଣ",
            error: "କ୍ଷମା କରନ୍ତୁ, ମୋତେ ଏକ ତ୍ରୁଟିର ସାମ୍ନା କରିବାକୁ ପଡିଲା। ଦୟାକରି ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ କିମ୍ବା ଏକ ନୂଆ ପୂର୍ବାନୁମାନ ଆରମ୍ଭ କରନ୍ତୁ।",
            typing: "AI ଚିନ୍ତା କରୁଛି...",
            startNewPrediction: "ନୂଆ ପୂର୍ବାନୁମାନ ଆରମ୍ଭ କରନ୍ତୁ",
            inputPlaceholder: "ଉଦାହରଣ ସ୍ୱରୂପ, ୨ ଏକରରେ ଧାନ, ବାଲିଆ ଦୋରସା ମାଟି...",
            feedback: {
                prompt: "ଏହି ପୂର୍ବାନୁମାନ ସହାୟକ ଥିଲା କି?",
                placeholder: "କୌଣସି ଅତିରିକ୍ତ ମନ୍ତବ୍ୟ? (ବୈକଳ୍ପିକ)",
                submit: "ମତାମତ ଦାଖଲ କରନ୍ତୁ",
                thanks: "ଆପଣଙ୍କ ମତାମତ ପାଇଁ ଧନ୍ୟବାଦ!"
            }
        },
        inventoryWidget: {
            title: "ଅମଳ ଇନଭେଣ୍ଟୋରୀ ଏବଂ ବିକ୍ରୟ",
            loading: "ଇନଭେଣ୍ଟୋରୀ ଲୋଡ୍ ହେଉଛି...",
            error: "ଇନଭେଣ୍ଟୋରୀ ତଥ୍ୟ ଲୋଡ୍ କରିବାରେ ବିଫଳ।",
            noItems: "ଏପର୍ଯ୍ୟନ୍ତ କୌଣସି ଅମଳ ଲଗ୍ ହୋଇନାହିଁ। ଆରମ୍ଭ କରିବାକୁ ଆପଣଙ୍କର ପ୍ରଥମ ଅମଳ ଯୋଗ କରନ୍ତୁ।",
            addHarvest: "ନୂଆ ଅମଳ ଯୋଗ କରନ୍ତୁ",
            currentStock: "ବର୍ତ୍ତମାନ ଷ୍ଟକ୍",
            logSale: "ବିକ୍ରୟ ଲଗ୍ କରନ୍ତୁ",
            salesHistory: "ବିକ୍ରୟ ଇତିହାସ",
            noSales: "ଏହି ଆଇଟମ୍ ପାଇଁ ଏପର୍ଯ୍ୟନ୍ତ କୌଣସି ବିକ୍ରୟ ରେକର୍ଡ ହୋଇନାହିଁ।",
            totalValue: "ମୋଟ ଇନଭେଣ୍ଟୋରୀ ମୂଲ୍ୟ",
            uniqueCrops: "ଅନନ୍ୟ ଫସଲ",
            totalRevenue: "ମୋଟ ବିକ୍ରୟ ରାଜସ୍ୱ",
            estimatedValue: "ଅନୁମାନିତ ମୂଲ୍ୟ",
            logSaleInline: "ଏକ ବିକ୍ରୟ ଲଗ୍ କରନ୍ତୁ",
            mock: {
                crop1: "ଟମାଟୋ",
                crop2: "ମକା",
                crop3: "ଆଳୁ",
                agentName: "ଏଜେଣ୍ଟ ବର୍ମା"
            },
            verifiedOnBlockchain: "ବ୍ଲକଚେନରେ ସତ୍ୟାପିତ",
            viewProvenance: "ପ୍ରମାଣ ଦେଖନ୍ତୁ",
            provenanceModalTitle: "ଡିଜିଟାଲ୍ ପ୍ରମାଣ ପ୍ରମାଣପତ୍ର",
            digitalReceiptTitle: "ଅଫିସିଆଲ୍ ଡିଜିଟାଲ୍ ରସିଦ",
            scanForDetails: "ଏହି ଉତ୍ପାଦର ଯାତ୍ରା ସତ୍ୟାପନ କରିବାକୁ QR କୋଡ୍ ସ୍କାନ୍ କରନ୍ତୁ।",
            harvestDate: "ଅମଳ ତାରିଖ",
            initialQuantity: "ପ୍ରାରମ୍ଭିକ ପରିମାଣ",
            blockchainTxID: "ବ୍ଲକଚେନ୍ କାରବାର ID",
            supplyChainJourney: "ଯୋଗାଣ ଶୃଙ୍ଖଳା ଯାତ୍ରା",
            journeyStep1: "ଫାର୍ମରେ ଅମଳ ହୋଇଛି",
            qrCodeData: {
                title: "ଏଗ୍ରିଜିନିୟସ୍ ଉତ୍ପାଦ ସତ୍ୟାପନ",
                crop: "ଫସଲ",
                harvested: "ଅମଳ ହୋଇଛି",
                farm: "ଫାର୍ମ",
                traceId: "ଟ୍ରେସ୍ ID"
            },
            addModalTitle: "ଏକ ନୂଆ ଅମଳ ଲଗ୍ କରନ୍ତୁ",
            cropNameLabel: "ଫସଲ ନାମ",
            cropNamePlaceholder: "ଉଦାହରଣ ସ୍ୱରୂପ, ଟମାଟୋ",
            quantityLabel: "ପ୍ରାରମ୍ଭିକ ପରିମାଣ",
            unitLabel: "ଏକକ",
            units: {
                kg: "କିଗ୍ରା",
                ton: "ଟନ୍",
                quintal: "କ୍ୱିଣ୍ଟାଲ୍"
            },
            addHarvestButton: "ଇନଭେଣ୍ଟୋରୀରେ ଯୋଗ କରନ୍ତୁ",
            logSaleModalTitle: "ପାଇଁ ଏକ ବିକ୍ରୟ ଲଗ୍ କରନ୍ତୁ",
            quantitySoldLabel: "ବିକ୍ରି ହୋଇଥିବା ପରିମାଣ",
            pricePerUnitLabel: "ପ୍ରତି ଏକକ ମୂଲ୍ୟ (₹)",
            buyerLabel: "କ୍ରେତା",
            buyerPlaceholder: "ଉଦାହରଣ ସ୍ୱରୂପ, ସ୍ଥାନୀୟ ବଜାର",
            logSaleButton: "ବିକ୍ରୟ ରେକର୍ଡ କରନ୍ତୁ",
            buyerTypeLabel: "କ୍ରେତା ପ୍ରକାର",
            privateBuyer: "ବ୍ୟକ୍ତିଗତ",
            governmentBuyer: "ସରକାରୀ",
            procurementIdLabel: "କ୍ରୟ ID",
            procurementIdPlaceholder: "ଉଦାହରଣ ସ୍ୱରୂପ, GOV-12345",
            agencyNameLabel: "ଏଜେନ୍ସି ନାମ",
            agencyNamePlaceholder: "ଉଦାହରଣ ସ୍ୱରୂପ, ଭାରତୀୟ ଖାଦ୍ୟ ନିଗମ",
            verification: {
                verifiedBy: "{agent} ଙ୍କ ଦ୍ୱାରା ସତ୍ୟାପିତ",
                verifiedOn: "{date} ରେ",
                approveButton: "ଅନୁମୋଦନ କରନ୍ତୁ"
            },
            journey: {
                procuredBy: "{agency} ଙ୍କ ଦ୍ୱାରା କ୍ରୟ କରାଯାଇଛି",
                qualityCheck: "ଗୁଣବତ୍ତା ଯାଞ୍ଚ",
                subsidy: "ସବସିଡି",
                status: {
                    pending: "ବିଚାରାଧୀନ",
                    pendingVerification: "ସତ୍ୟାପନ ପାଇଁ ବିଚାରାଧୀନ",
                    approved: "ଅନୁମୋଦିତ",
                    rejected: "ପ୍ରତ୍ୟାଖ୍ୟାନ",
                    processed: "ପ୍ରକ୍ରିୟାକୃତ",
                    ineligible: "ଅଯୋଗ୍ୟ"
                }
            },
            close: "ବନ୍ଦ କରନ୍ତୁ",
            cancel: "ବାତିଲ୍ କରନ୍ତୁ",
            save: "ସଂରକ୍ଷଣ କରନ୍ତୁ",
        },
        coldStorageWidget: {
            title: "କୋଲ୍ଡ ଷ୍ଟୋରେଜ୍ ଏବଂ ଲଜିଷ୍ଟିକ୍ସ",
            subtitle: "ଆପଣଙ୍କ ଅମଳ ପରବର୍ତ୍ତୀ ଯୋଗାଣ ଶୃଙ୍ଖଳାକୁ ସହଜରେ ପରିଚାଳନା କରନ୍ତୁ।",
            findStorageButton: "ନିକଟସ୍ଥ ଷ୍ଟୋରେଜ୍ ଖୋଜନ୍ତୁ",
            logisticsTitle: "ଲଜିଷ୍ଟିକ୍ସ ପାର୍ଟନର୍",
            marketPricesTitle: "ଲାଇଭ୍ ବଜାର ମୂଲ୍ୟ",
            callNow: "ବର୍ତ୍ତମାନ କଲ୍ କରନ୍ତୁ",
            getDirections: "ଦିଗ ନିର୍ଦ୍ଦେଶନା ପାଆନ୍ତୁ",
            modal: {
                title: "ନିକଟସ୍ଥ କୋଲ୍ଡ ଷ୍ଟୋରେଜ୍",
                capacityLabel: "ଉପଲବ୍ଧ କ୍ଷମତା",
                priceLabel: "ମୂଲ୍ୟ",
                priceUnit: "/ଟନ୍/ମାସ",
                distanceUnit: "କିମି ଦୂର",
                findingLocation: "ଆପଣଙ୍କ ସ୍ଥାନ ଖୋଜାଯାଉଛି...",
                error: "ସ୍ଥାନ ପାଇବାରେ ଅସମର୍ଥ। ସମସ୍ତ ସୁବିଧା ଦେଖାଉଛି।",
                noFacilitiesWithinRange: "୮୦୦ କିମି ବ୍ୟାସାର୍ଦ୍ଧ ମଧ୍ୟରେ କୌଣସି କୋଲ୍ଡ ଷ୍ଟୋରେଜ୍ ସୁବିଧା ମିଳିଲା ନାହିଁ।"
            },
            facilities: [
                { id: 'cs1', name: "ଏଗ୍ରିକୁଲ୍ ସମାଧାନ", location: "ନାସିକ୍, MH", lat: 19.9975, lon: 73.7898, capacityTons: 500, pricePerTonPerMonth: 800 },
                { id: 'cs2', name: "ଫ୍ରେଶକିପ୍ ଷ୍ଟୋରେଜ୍", location: "ହାପୁର, UP", lat: 28.7301, lon: 77.7779, capacityTons: 1200, pricePerTonPerMonth: 750 },
                { id: 'cs3', name: "ହିମାଳୟାନ କୋଲ୍ଡ ଚେନ୍", location: "ସିମଲା, HP", lat: 31.1048, lon: 77.1734, capacityTons: 300, pricePerTonPerMonth: 950 },
                { id: 'cs4', name: "କୋଷ୍ଟାଲ୍ କୋଲ୍ଡ ଷ୍ଟୋରେଜ୍", location: "ପୁରୀ, OD", lat: 19.8134, lon: 85.8312, capacityTons: 450, pricePerTonPerMonth: 850 }
            ],
            partners: [
                { id: 'lp1', name: "କିଷାନକନେକ୍ଟ ଟ୍ରାନ୍ସପୋର୍ଟ", vehicleType: "ରେଫ୍ରିଜେରେଟେଡ୍ ଟ୍ରକ୍", contact: "9876543210" },
                { id: 'lp2', name: "ଏଗ୍ରୋହଲ୍ ଲଜିଷ୍ଟିକ୍ସ", vehicleType: "ମଲ୍ଟି-କମୋଡିଟି କ୍ୟାରିଅର୍", contact: "8765432109" },
            ],
            marketPrices: [
                { id: 'mp1', commodity: "ଟମାଟୋ", price: 2500, change: 'up' },
                { id: 'mp2', commodity: "ଆଳୁ", price: 1800, change: 'down' },
                { id: 'mp3', commodity: "ପିଆଜ", price: 2100, change: 'up' },
                { id: 'mp4', commodity: "ଗହମ", price: 2250, change: 'down' },
                { id: 'mp5', commodity: "ମକା", price: 1950, change: 'up' },
                { id: 'mp6', commodity: "ସୋୟାବିନ୍", price: 3100, change: 'down' },
            ]
        },
        governmentSchemesWidget: {
            title: "ସରକାରୀ ଯୋଜନା ଏବଂ ସବସିଡି",
            subtitle: "ଆପଣଙ୍କ ଫାର୍ମ ପାଇଁ କାର୍ଯ୍ୟକ୍ରମ ଏବଂ ଆର୍ଥିକ ସହାୟତା ଆବିଷ୍କାର କରନ୍ତୁ।",
            viewDetails: "ବିବରଣୀ ଦେଖନ୍ତୁ",
            applyNow: "ବର୍ତ୍ତମାନ ଆବେଦନ କରନ୍ତୁ",
            modal: {
                aboutScheme: "ଯୋଜନା ବିଷୟରେ",
                eligibilityTitle: "ଯୋଗ୍ୟତା ମାନଦଣ୍ଡ",
                documentsTitle: "ଆବଶ୍ୟକୀୟ ଦଲିଲ"
            },
            schemes: [
                {
                    id: 's1',
                    name: "ପିଏମ୍-କିଷାନ ଯୋଜନା",
                    category: "ଆର୍ଥିକ ସହାୟତା",
                    description: "ସମସ୍ତ ଭୂମିଧାରୀ କୃଷକ ପରିବାରକୁ ବାର୍ଷିକ ₹୬,୦୦୦ ଆୟ ସହାୟତା ପ୍ରଦାନ କରେ।",
                    fullDescription: "ପ୍ରଧାନମନ୍ତ୍ରୀ କିଷାନ ସମ୍ମାନ ନିଧି (ପିଏମ୍-କିଷାନ) ଭାରତ ସରକାରଙ୍କ ଠାରୁ ୧୦୦% ପାଣ୍ଠି ସହିତ ଏକ କେନ୍ଦ୍ରୀୟ କ୍ଷେତ୍ର ଯୋଜନା। ଏହା ସମସ୍ତ ଭୂମିଧାରୀ କୃଷକ ପରିବାରକୁ ତିନିଟି ସମାନ କିସ୍ତିରେ ବାର୍ଷିକ ₹୬,୦୦୦/- ଆୟ ସହାୟତା ପ୍ରଦାନ କରେ।",
                    eligibility: ["ଭାରତୀୟ ନାଗରିକ ହେବା ଆବଶ୍ୟକ।", "ଚାଷ ଯୋଗ୍ୟ ଜମିର ମାଲିକ ହେବା ଆବଶ୍ୟକ।", "କିଛି ବହିଷ୍କାର ମାନଦଣ୍ଡ ଲାଗୁ ହୁଏ (ଯଥା, ସାଂସ୍ଥାନିକ ଜମିଧାରୀ, ଉଚ୍ଚ ଆୟକାରୀ ବ୍ୟକ୍ତି)।"],
                    documents: ["ଆଧାର କାର୍ଡ", "ଜମି କାଗଜପତ୍ର", "ବ୍ୟାଙ୍କ ଖାତା ବିବରଣୀ"],
                    applyLink: "https://pmkisan.gov.in/"
                },
                {
                    id: 's2',
                    name: "ପ୍ରଧାନମନ୍ତ୍ରୀ ଫସଲ ବୀମା ଯୋଜନା (PMFBY)",
                    category: "ଫସଲ ବୀମା",
                    description: "କୌଣସି ଅଧିସୂଚିତ ଫସଲ ବିଫଳ ହେଲେ କୃଷକମାନଙ୍କୁ ବୀମା କଭରେଜ୍ ଏବଂ ଆର୍ଥିକ ସହାୟତା।",
                    fullDescription: "PMFBY ଫସଲ ବିଫଳତା ବିରୁଦ୍ଧରେ ଏକ ବ୍ୟାପକ ବୀମା କଭର୍ ପ୍ରଦାନ କରି କୃଷକମାନଙ୍କ ଆୟକୁ ସ୍ଥିର କରିବାରେ ସାହାଯ୍ୟ କରିବାକୁ ଲକ୍ଷ୍ୟ ରଖିଛି। ଏହା ପୂର୍ବ-ବୁଣାଠାରୁ ଅମଳ ପରବର୍ତ୍ତୀ ପର୍ଯ୍ୟନ୍ତ ସମସ୍ତ ଅଣ-ପ୍ରତିରୋଧଯୋଗ୍ୟ ପ୍ରାକୃତିକ ବିପଦକୁ କଭର୍ କରେ।",
                    eligibility: ["ଅଧିସୂଚିତ ଅଞ୍ଚଳରେ ଅଧିସୂଚିତ ଫସଲ ଚାଷ କରୁଥିବା ସମସ୍ତ କୃଷକ, ଭାଗଚାଷୀ ଏବଂ ଭଡାଟିଆ ଚାଷୀଙ୍କ ସମେତ, କଭରେଜ୍ ପାଇଁ ଯୋଗ୍ୟ।"],
                    documents: ["ଜମି ରେକର୍ଡ", "ଆଧାର କାର୍ଡ", "ବ୍ୟାଙ୍କ ପାସବୁକ୍", "ଫସଲ ବୁଣା ପ୍ରମାଣପତ୍ର"],
                    applyLink: "https://pmfby.gov.in/"
                },
                {
                    id: 's3',
                    name: "କିଷାନ କ୍ରେଡିଟ୍ କାର୍ଡ (KCC)",
                    category: "ଋଣ / କ୍ରେଡିଟ୍",
                    description: "କୃଷକମାନଙ୍କୁ ସେମାନଙ୍କ ଚାଷ ଏବଂ ଅନ୍ୟାନ୍ୟ ଆବଶ୍ୟକତା ପାଇଁ ସମୟୋଚିତ ଋଣ ପ୍ରଦାନ କରେ।",
                    fullDescription: "କୃଷି, ମତ୍ସ୍ୟପାଳନ ଏବଂ ପଶୁପାଳନ କ୍ଷେତ୍ରରେ କୃଷକମାନଙ୍କ ଋଣ ଆବଶ୍ୟକତା ପୂରଣ ହେଉଛି ବୋଲି ସୁନିଶ୍ଚିତ କରିବା ପାଇଁ KCC ଯୋଜନା ଆରମ୍ଭ କରାଯାଇଥିଲା। ଏହା ସେମାନଙ୍କୁ ସ୍ୱଳ୍ପକାଳୀନ ଋଣ ପାଇବାରେ ସାହାଯ୍ୟ କରି ଏବଂ ସେମାନଙ୍କୁ ଯନ୍ତ୍ରପାତି କିଣିବା ଏବଂ ସେମାନଙ୍କ ଅନ୍ୟାନ୍ୟ ଖର୍ଚ୍ଚ ପାଇଁ ଏକ କ୍ରେଡିଟ୍ ସୀମା ପ୍ରଦାନ କରି କରାଯାଇଥିଲା।",
                    eligibility: ["ସମସ୍ତ କୃଷକ - ବ୍ୟକ୍ତିଗତ/ସଂଯୁକ୍ତ ଋଣଗ୍ରହୀତା ଯେଉଁମାନେ ମାଲିକ ଚାଷୀ।", "ଭଡାଟିଆ ଚାଷୀ, ମୌଖିକ ଲିଜ୍ଧାରୀ ଏବଂ ଭାଗଚାଷୀ।", "କୃଷକମାନଙ୍କ ସ୍ୱୟଂ ସହାୟକ ଗୋଷ୍ଠୀ (SHGs) କିମ୍ବା ଯୁଗ୍ମ ଦାୟିତ୍ୱ ଗୋଷ୍ଠୀ (JLGs)।"],
                    documents: ["ପୂରଣ ହୋଇଥିବା ଆବେଦନ ଫର୍ମ", "ପରିଚୟ ପ୍ରମାଣ (ଆଧାର, ପାନ୍, ଇତ୍ୟାଦି)", "ঠিকଣା ପ୍ରମାଣ", "ଜମି ଦଲିଲ"],
                    applyLink: "https://www.sbi.co.in/web/agri-rural/agriculture-banking/kisan-credit-card"
                }
            ]
        },
        marketPriceWidget: {
            title: "ବଜାର ମୂଲ୍ୟ ବିଶ୍ଳେଷଣ ଏବଂ ପୂର୍ବାନୁମାନ",
            subtitle: "ଐତିହାସିକ ଟ୍ରେଣ୍ଡ୍ ବିଶ୍ଳେଷଣ କରନ୍ତୁ ଏବଂ AI-ଚାଳିତ ମୂଲ୍ୟ ପୂର୍ବାନୁମାନ ପାଆନ୍ତୁ।",
            selectCommodity: "ଏକ ସାମଗ୍ରୀ ଚୟନ କରନ୍ତୁ",
            historicalPrice: "ଐତିହାସିକ ମୂଲ୍ୟ (₹/କ୍ୱିଣ୍ଟାଲ୍)",
            commodities: {
                "Tomato": "ଟମାଟୋ",
                "Wheat": "ଗହମ",
                "Potato": "ଆଳୁ"
            },
            initialMessage: "ମୁଁ ଭବିଷ୍ୟତର ବଜାର ମୂଲ୍ୟ ପୂର୍ବାନୁମାନ କରିବାରେ ସାହାଯ୍ୟ କରିପାରିବି। ଆପଣ କ'ଣ ଜାଣିବାକୁ ଚାହାଁନ୍ତି?",
            inputPlaceholder: "ଉଦାହରଣ ସ୍ୱରୂପ, ଆଗାମୀ ୩ ମାସ ପାଇଁ ପୂର୍ବାନୁମାନ?",
            typing: "AI ବିଶ୍ଳେଷଣ କରୁଛି...",
            error: "କ୍ଷମା କରନ୍ତୁ, ମୁଁ ଏକ ପୂର୍ବାନୁମାନ ସୃଷ୍ଟି କରିପାରିଲି ନାହିଁ। ଦୟାକରି ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ।",
            forecastResult: "AI ମୂଲ୍ୟ ପୂର୍ବାନୁମାନ",
            predictedRange: "ଅନୁମାନିତ ସୀମା",
            confidence: "ଆତ୍ମବିଶ୍ୱାସ",
            analysis: "ବିଶ୍ଳେଷଣ",
            historicalData: {
                "Tomato": [ { "date": "ଜାନୁ", "price": 2200 }, { "date": "ଫେବ୍ରୁ", "price": 2400 }, { "date": "ମାର୍ଚ୍ଚ", "price": 2100 }, { "date": "ଏପ୍ରି", "price": 2500 }, { "date": "ମେ", "price": 2800 }, { "date": "ଜୁନ୍", "price": 3100 }, { "date": "ଜୁଲାଇ", "price": 3500 }, { "date": "ଅଗ", "price": 3200 }, { "date": "ସେପ୍ଟେ", "price": 2900 }, { "date": "ଅକ୍ଟୋ", "price": 2600 }, { "date": "ନଭେ", "price": 2400 }, { "date": "ଡିସେ", "price": 2700 } ],
                "Wheat": [ { "date": "ଜାନୁ", "price": 2050 }, { "date": "ଫେବ୍ରୁ", "price": 2080 }, { "date": "ମାର୍ଚ୍ଚ", "price": 2100 }, { "date": "ଏପ୍ରି", "price": 2150 }, { "date": "ମେ", "price": 2200 }, { "date": "ଜୁନ୍", "price": 2250 }, { "date": "ଜୁଲାଇ", "price": 2230 }, { "date": "ଅଗ", "price": 2200 }, { "date": "ସେପ୍ଟେ", "price": 2180 }, { "date": "ଅକ୍ଟୋ", "price": 2160 }, { "date": "ନଭେ", "price": 2120 }, { "date": "ଡିସେ", "price": 2140 } ],
                "Potato": [ { "date": "ଜାନୁ", "price": 1500 }, { "date": "ଫେବ୍ରୁ", "price": 1400 }, { "date": "ମାର୍ଚ୍ଚ", "price": 1600 }, { "date": "ଏପ୍ରି", "price": 1700 }, { "date": "ମେ", "price": 1650 }, { "date": "ଜୁନ୍", "price": 1800 }, { "date": "ଜୁଲାଇ", "price": 1900 }, { "date": "ଅଗ", "price": 1850 }, { "date": "ସେପ୍ଟେ", "price": 1750 }, { "date": "ଅକ୍ଟୋ", "price": 1600 }, { "date": "ନଭେ", "price": 1550 }, { "date": "ଡିସେ", "price": 1650 } ]
            }
        }
    }
};
