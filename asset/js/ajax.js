// Common Ajax function (POST, data is sent as JSON text in "data")
// url = path from project root, e.g. 'controller/checkUsernameController.php'
// callback = function that receives the response text
function sendAjax(url, dataObject, callback){
    let data = JSON.stringify(dataObject);

    let xhttp = new XMLHttpRequest();
    xhttp.open('POST', BASE_URL + url, true);
    xhttp.setRequestHeader("Content-type", "application/x-www-form-urlencoded");

    xhttp.onreadystatechange = function(){
        if(this.readyState == 4 && this.status == 200){
            callback(this.responseText);
        }
    }

    xhttp.send("data=" + encodeURIComponent(data));
}

// Ajax with a file upload (FormData: "data" = JSON text, plus the file fields)
function sendAjaxForm(url, formData, callback){
    let xhttp = new XMLHttpRequest();
    xhttp.open('POST', BASE_URL + url, true);

    // No Content-type header here: the browser sets it (multipart) by itself
    xhttp.onreadystatechange = function(){
        if(this.readyState == 4 && this.status == 200){
            callback(this.responseText);
        }
    }

    xhttp.send(formData);
}

// ---------- Common modal functions ----------
function openModal(modalId){
    document.getElementById(modalId).style.display = 'block';
}

function closeModal(modalId){
    document.getElementById(modalId).style.display = 'none';
}

// ---------- Common message functions ----------

// Show a green (success) or red (error) message inside the box with this id
function showMessage(boxId, message, success){
    let box = document.getElementById(boxId);
    if(success){
        box.innerHTML = "<div class='alert alert-success'></div>";
    } else {
        box.innerHTML = "<div class='alert alert-error'></div>";
    }
    // textContent keeps the message safe from HTML
    box.firstChild.textContent = message;
}

// Put server error messages under the form fields
// fieldMap = {serverKey: 'idOfErrorElement'}
function showFieldErrors(errors, fieldMap){
    for(let key in fieldMap){
        if(errors[key]){
            // textContent keeps the message safe from HTML
            document.getElementById(fieldMap[key]).textContent = errors[key];
        }
    }
}

// ---------- Registration: Username and Email availability ----------

// Check Username Availability (Ajax)
function checkUsernameAvailability(){
    let usernameError = document.getElementById('usernameError');
    let usernameSuccess = document.getElementById('usernameSuccess');

    usernameSuccess.innerHTML = "";
    usernameTaken = false;

    // Format must be valid first
    if(!checkUsernameReg()){
        return;
    }

    let username = document.getElementById('username').value.trim();

    sendAjax('controller/checkUsernameController.php', {'username': username}, function(responseText){
        let response = JSON.parse(responseText);
        if(response.exists){
            usernameTaken = true;
            usernameError.innerHTML = "Username already exists!";
            usernameSuccess.innerHTML = "";
        } else {
            usernameError.innerHTML = "";
            usernameSuccess.innerHTML = "Username available!";
        }
    });
}

// Check Email Availability (Ajax)
function checkEmailAvailability(){
    let emailError = document.getElementById('emailError');
    let emailSuccess = document.getElementById('emailSuccess');

    emailSuccess.innerHTML = "";
    emailTaken = false;

    // Format must be valid first
    if(!checkEmailReg()){
        return;
    }

    let email = document.getElementById('email').value.trim();

    sendAjax('controller/checkEmailController.php', {'email': email}, function(responseText){
        let response = JSON.parse(responseText);
        if(response.exists){
            emailTaken = true;
            emailError.innerHTML = "Email already exists!";
            emailSuccess.innerHTML = "";
        } else {
            emailError.innerHTML = "";
            emailSuccess.innerHTML = "Email available!";
        }
    });
}

// ---------- User Management ----------

// Used to ignore old responses when the admin types fast
let userSearchId = 0;

// Search users (Ajax) - runs on every key press / filter change
function searchUsers(){
    let keyword = document.getElementById('keyword').value.trim();
    let role = document.getElementById('roleFilter').value;
    let status = document.getElementById('statusFilter').value;

    userSearchId++;
    let thisSearch = userSearchId;

    sendAjax('controller/searchUserController.php', {'keyword': keyword, 'role': role, 'status': status}, function(responseText){
        if(thisSearch == userSearchId){
            document.getElementById('userTable').innerHTML = responseText;
        }
    });
}

function resetUserFilters(){
    document.getElementById('keyword').value = "";
    document.getElementById('roleFilter').value = "";
    document.getElementById('statusFilter').value = "";
    searchUsers();
}

function showUserMessage(message, success){
    showMessage('userMessage', message, success);
}

// Approve / Reject / Block / Unblock (Ajax)
function changeUserStatus(userId, status){
    if(status == 'blocked'){
        if(!confirm("Block this user? He will not be able to use the system.")){
            return;
        }
    }

    if(status == 'rejected'){
        if(!confirm("Reject this account?")){
            return;
        }
    }

    sendAjax('controller/updateUserStatusController.php', {'user_id': userId, 'status': status}, function(responseText){
        let response = JSON.parse(responseText);
        showUserMessage(response.message, response.success);
        searchUsers();
    });
}

// Change role (Ajax)
function changeUserRole(userId){
    let role = document.getElementById('role_' + userId).value;

    if(!confirm("Change this user's role to " + role + "?")){
        // Put the old role back in the dropdown
        searchUsers();
        return;
    }

    sendAjax('controller/updateUserRoleController.php', {'user_id': userId, 'role': role}, function(responseText){
        let response = JSON.parse(responseText);
        showUserMessage(response.message, response.success);
        searchUsers();
    });
}

// ---------- Pond Management ----------

// Used to ignore old responses when the user types fast
let pondSearchId = 0;

// Search ponds (Ajax) - runs on every key press / filter change
function searchPonds(){
    let keyword = document.getElementById('pondKeyword').value.trim();
    let status = document.getElementById('pondStatusFilter').value;

    pondSearchId++;
    let thisSearch = pondSearchId;

    sendAjax('controller/searchPondController.php', {'keyword': keyword, 'status': status}, function(responseText){
        if(thisSearch == pondSearchId){
            document.getElementById('pondTable').innerHTML = responseText;
        }
    });
}

function resetPondFilters(){
    document.getElementById('pondKeyword').value = "";
    document.getElementById('pondStatusFilter').value = "";
    searchPonds();
}

function showPondMessage(message, success){
    showMessage('pondMessage', message, success);
}

// Empty the form fields
function clearPondForm(){
    document.getElementById('pond_id').value = "0";
    document.getElementById('pond_name').value = "";
    document.getElementById('area').value = "";
    document.getElementById('depth').value = "";
    document.getElementById('capacity').value = "";
    document.getElementById('water_condition').value = "";
    clearPondErrors();
}

function openAddPond(){
    clearPondForm();
    document.getElementById('pondModalTitle').innerHTML = "Add Pond";
    openModal('pondModal');
}

// Load the pond into the form (Ajax) and open the modal
function openEditPond(pondId){
    sendAjax('controller/getPondController.php', {'pond_id': pondId}, function(responseText){
        let response = JSON.parse(responseText);

        if(!response.success){
            showPondMessage(response.message, false);
            return;
        }

        clearPondForm();
        document.getElementById('pond_id').value = response.pond.id;
        document.getElementById('pond_name').value = response.pond.pond_name;
        document.getElementById('area').value = response.pond.area;
        document.getElementById('depth').value = response.pond.depth;
        document.getElementById('capacity').value = response.pond.capacity;
        document.getElementById('water_condition').value = response.pond.water_condition;

        document.getElementById('pondModalTitle').innerHTML = "Edit Pond";
        openModal('pondModal');
    });
}

// Save pond (Add or Edit) (Ajax)
function savePond(){
    if(!validatePondForm()){
        return;
    }

    let pondData = {
        'pond_id': document.getElementById('pond_id').value,
        'pond_name': document.getElementById('pond_name').value.trim(),
        'area': document.getElementById('area').value.trim(),
        'depth': document.getElementById('depth').value.trim(),
        'capacity': document.getElementById('capacity').value.trim(),
        'water_condition': document.getElementById('water_condition').value
    };

    sendAjax('controller/savePondController.php', pondData, function(responseText){
        let response = JSON.parse(responseText);

        if(response.success){
            closeModal('pondModal');
            showPondMessage(response.message, true);
            searchPonds();
            return;
        }

        // Show the server errors under the fields
        if(response.errors){
            clearPondErrors();
            showFieldErrors(response.errors, {
                'pond_name': 'pondNameError',
                'area': 'areaError',
                'depth': 'depthError',
                'capacity': 'capacityError',
                'water_condition': 'conditionError'
            });
        } else {
            closeModal('pondModal');
            showPondMessage(response.message, false);
        }
    });
}

// Deactivate / Activate pond (Ajax)
function changePondStatus(pondId, status){
    if(status == 'inactive'){
        if(!confirm("Deactivate this pond? Its records will be kept.")){
            return;
        }
    }

    sendAjax('controller/updatePondStatusController.php', {'pond_id': pondId, 'status': status}, function(responseText){
        let response = JSON.parse(responseText);
        showPondMessage(response.message, response.success);
        searchPonds();
    });
}

// ---------- Fish Stock & Stocking ----------

// Used to ignore old responses when the filters change fast
let stockSearchId = 0;

function showStockMessage(message, success){
    showMessage('stockMessage', message, success);
}

// Summary cards + estimate table (Ajax)
function loadStockSummary(){
    sendAjax('controller/loadStockSummaryController.php', {}, function(responseText){
        document.getElementById('stockSummary').innerHTML = responseText;
    });
}

// Stocking history with pond / species filters (Ajax)
function searchStockings(){
    let pondId = document.getElementById('stockFilterPond').value;
    let speciesId = document.getElementById('stockFilterSpecies').value;

    stockSearchId++;
    let thisSearch = stockSearchId;

    sendAjax('controller/searchStockingController.php', {'pond_id': pondId, 'species_id': speciesId}, function(responseText){
        if(thisSearch == stockSearchId){
            document.getElementById('stockTable').innerHTML = responseText;
        }
    });
}

// Adjustment history (Ajax)
function loadAdjustments(){
    sendAjax('controller/searchAdjustmentController.php', {}, function(responseText){
        document.getElementById('adjustmentTable').innerHTML = responseText;
    });
}

// Reload all three parts of the page
function refreshStockPage(){
    loadStockSummary();
    searchStockings();
    loadAdjustments();
}

function resetStockFilters(){
    document.getElementById('stockFilterPond').value = "0";
    document.getElementById('stockFilterSpecies').value = "0";
    searchStockings();
}

// Empty the Add Stocking form
function clearStockForm(){
    let dateField = document.getElementById('stock_date');

    document.getElementById('stock_pond').value = "";
    document.getElementById('stock_species').value = "";
    dateField.value = dateField.max;
    document.getElementById('stock_count').value = "";
    document.getElementById('stock_price').value = "";
    document.getElementById('stockTotal').value = "Tk 0.00";
    clearStockErrors();
}

function openAddStocking(){
    clearStockForm();
    openModal('stockModal');
}

// Save stocking record (Ajax)
function saveStocking(){
    if(!validateStockForm()){
        return;
    }

    let stockData = {
        'pond_id': document.getElementById('stock_pond').value,
        'species_id': document.getElementById('stock_species').value,
        'stocking_date': document.getElementById('stock_date').value,
        'fingerling_count': document.getElementById('stock_count').value.trim(),
        'unit_price': document.getElementById('stock_price').value.trim()
    };

    sendAjax('controller/saveStockingController.php', stockData, function(responseText){
        let response = JSON.parse(responseText);

        if(response.success){
            closeModal('stockModal');
            showStockMessage(response.message, true);
            refreshStockPage();
            return;
        }

        // Show the server errors under the fields
        if(response.errors){
            clearStockErrors();
            showFieldErrors(response.errors, {
                'pond_id': 'stockPondError',
                'species_id': 'stockSpeciesError',
                'stocking_date': 'stockDateError',
                'fingerling_count': 'stockCountError',
                'unit_price': 'stockPriceError'
            });
        } else {
            closeModal('stockModal');
            showStockMessage(response.message, false);
        }
    });
}

// Empty the Adjust Stock form
function clearAdjustmentForm(){
    let dateField = document.getElementById('adj_date');

    document.getElementById('adj_pond').value = "";
    document.getElementById('adj_species').value = "";
    document.getElementById('adj_type').value = "decrease";
    document.getElementById('adj_count').value = "";
    dateField.value = dateField.max;
    document.getElementById('adj_reason').value = "";
    clearAdjustmentErrors();
}

function openAdjustStock(){
    clearAdjustmentForm();
    openModal('adjustModal');
}

// Save stock adjustment (Ajax)
function saveAdjustment(){
    if(!validateAdjustmentForm()){
        return;
    }

    let adjustmentData = {
        'pond_id': document.getElementById('adj_pond').value,
        'species_id': document.getElementById('adj_species').value,
        'adjustment_type': document.getElementById('adj_type').value,
        'adjustment_count': document.getElementById('adj_count').value.trim(),
        'adjustment_date': document.getElementById('adj_date').value,
        'reason': document.getElementById('adj_reason').value.trim()
    };

    sendAjax('controller/saveAdjustmentController.php', adjustmentData, function(responseText){
        let response = JSON.parse(responseText);

        if(response.success){
            closeModal('adjustModal');
            showStockMessage(response.message, true);
            refreshStockPage();
            return;
        }

        // Show the server errors under the fields
        if(response.errors){
            clearAdjustmentErrors();
            showFieldErrors(response.errors, {
                'pond_id': 'adjPondError',
                'species_id': 'adjSpeciesError',
                'adjustment_type': 'adjTypeError',
                'adjustment_count': 'adjCountError',
                'adjustment_date': 'adjDateError',
                'reason': 'adjReasonError'
            });
        } else {
            closeModal('adjustModal');
            showStockMessage(response.message, false);
        }
    });
}

// ---------- Feed Management ----------

// Used to ignore old responses when the filters change fast
let feedSearchId = 0;
let feedSummaryId = 0;

function showFeedMessage(message, success){
    showMessage('feedMessage', message, success);
}

// Daily summary of the selected date (Ajax)
function loadFeedSummary(){
    let date = document.getElementById('feedSummaryDate').value;

    feedSummaryId++;
    let thisLoad = feedSummaryId;

    sendAjax('controller/loadFeedSummaryController.php', {'date': date}, function(responseText){
        if(thisLoad == feedSummaryId){
            document.getElementById('feedSummary').innerHTML = responseText;
        }
    });
}

// Set the summary date back to today
function setSummaryToday(){
    let field = document.getElementById('feedSummaryDate');
    field.value = field.max;
    loadFeedSummary();
}

// Feed history with pond + date range filters (Ajax)
function searchFeed(){
    let pondId = document.getElementById('feedFilterPond').value;
    let from = document.getElementById('feedFilterFrom').value;
    let to = document.getElementById('feedFilterTo').value;
    let filterError = document.getElementById('feedFilterError');

    // End date must not be before the start date
    if(from != "" && to != "" && to < from){
        filterError.innerHTML = "End date must not be before the start date!";
        return;
    }
    filterError.innerHTML = "";

    feedSearchId++;
    let thisSearch = feedSearchId;

    sendAjax('controller/searchFeedController.php', {'pond_id': pondId, 'from': from, 'to': to}, function(responseText){
        if(thisSearch == feedSearchId){
            document.getElementById('feedTable').innerHTML = responseText;
        }
    });
}

function resetFeedFilters(){
    document.getElementById('feedFilterPond').value = "0";
    document.getElementById('feedFilterFrom').value = "";
    document.getElementById('feedFilterTo').value = "";
    searchFeed();
}

// Reload both parts of the page
function refreshFeedPage(){
    loadFeedSummary();
    searchFeed();
}

// Empty the Add Feeding Record form
function clearFeedForm(){
    let dateField = document.getElementById('feed_date');

    document.getElementById('feed_pond').value = "";
    dateField.value = dateField.max;
    document.getElementById('feed_type').value = "";
    document.getElementById('feed_quantity').value = "";
    document.getElementById('feed_price').value = "";
    document.getElementById('feedCost').value = "Tk 0.00";

    currentFeedStock = null;
    clearFeedErrors();
}

function openAddFeed(){
    clearFeedForm();
    openModal('feedModal');
}

// Get the remaining stock of the selected feed type (Ajax)
function loadFeedStock(){
    let itemId = document.getElementById('feed_type').value;

    currentFeedStock = null;
    updateFeedStockHint();

    if(itemId == ""){
        return;
    }

    sendAjax('controller/getFeedStockController.php', {'item_id': itemId}, function(responseText){
        let response = JSON.parse(responseText);

        // Ignore the answer if another feed type was selected in the meantime
        if(document.getElementById('feed_type').value != itemId){
            return;
        }

        if(response.success){
            currentFeedStock = toHundredths(String(response.quantity));
        }
        updateFeedStockHint();
    });
}

// Save feed record (Ajax)
function saveFeed(){
    if(!validateFeedForm()){
        return;
    }

    let feedData = {
        'pond_id': document.getElementById('feed_pond').value,
        'feed_date': document.getElementById('feed_date').value,
        'item_id': document.getElementById('feed_type').value,
        'quantity_kg': document.getElementById('feed_quantity').value.trim(),
        'price_per_kg': document.getElementById('feed_price').value.trim()
    };

    sendAjax('controller/saveFeedController.php', feedData, function(responseText){
        let response = JSON.parse(responseText);

        if(response.success){
            closeModal('feedModal');
            showFeedMessage(response.message, true);
            refreshFeedPage();
            return;
        }

        // Show the server errors under the fields
        if(response.errors){
            clearFeedErrors();
            showFieldErrors(response.errors, {
                'pond_id': 'feedPondError',
                'feed_date': 'feedDateError',
                'item_id': 'feedTypeError',
                'quantity_kg': 'feedQuantityError',
                'price_per_kg': 'feedPriceError'
            });
        } else {
            closeModal('feedModal');
            showFeedMessage(response.message, false);
        }
    });
}

// ---------- Water Quality & Health ----------

// Used to ignore old responses when the pond selector changes fast
let waterSummaryId = 0;
let waterSearchId = 0;
let healthSearchId = 0;
let treatmentSearchId = 0;

function showWaterMessage(message, success){
    showMessage('waterMessage', message, success);
}

// The pond selected at the top of the page (0 = all ponds)
function getWaterPond(){
    return document.getElementById('waterPondFilter').value;
}

// Banners, cards and reminders (Ajax)
function loadWaterSummary(){
    waterSummaryId++;
    let thisLoad = waterSummaryId;

    sendAjax('controller/loadWaterSummaryController.php', {'pond_id': getWaterPond()}, function(responseText){
        if(thisLoad == waterSummaryId){
            document.getElementById('waterSummary').innerHTML = responseText;
        }
    });
}

// Water test history (Ajax)
function searchWaterTests(){
    waterSearchId++;
    let thisSearch = waterSearchId;

    sendAjax('controller/searchWaterTestController.php', {'pond_id': getWaterPond()}, function(responseText){
        if(thisSearch == waterSearchId){
            document.getElementById('waterTable').innerHTML = responseText;
        }
    });
}

// Health observations (Ajax)
function searchHealth(){
    healthSearchId++;
    let thisSearch = healthSearchId;

    sendAjax('controller/searchHealthController.php', {'pond_id': getWaterPond()}, function(responseText){
        if(thisSearch == healthSearchId){
            document.getElementById('healthTable').innerHTML = responseText;
        }
    });
}

// Treatment log (Ajax)
function searchTreatments(){
    treatmentSearchId++;
    let thisSearch = treatmentSearchId;

    sendAjax('controller/searchTreatmentController.php', {'pond_id': getWaterPond()}, function(responseText){
        if(thisSearch == treatmentSearchId){
            document.getElementById('treatmentTable').innerHTML = responseText;
        }
    });
}

// The pond selector changed (or data was saved): reload everything on the page
function refreshWaterPage(){
    loadWaterSummary();
    searchWaterTests();
    searchHealth();
    searchTreatments();
}

// ----- Water test form -----

function clearWaterForm(){
    let dateField = document.getElementById('water_date');

    document.getElementById('water_pond').value = "";
    dateField.value = dateField.max;
    document.getElementById('water_ph').value = "";
    document.getElementById('water_temp').value = "";
    document.getElementById('water_oxygen').value = "";
    document.getElementById('water_next').value = "";
    clearWaterErrors();
}

function openAddWaterTest(){
    clearWaterForm();

    // Use the pond selected at the top of the page
    let pondId = getWaterPond();
    if(pondId != "0"){
        document.getElementById('water_pond').value = pondId;
    }

    openModal('waterModal');
}

// Save water test (Ajax)
function saveWaterTest(){
    if(!validateWaterForm()){
        return;
    }

    let waterData = {
        'pond_id': document.getElementById('water_pond').value,
        'test_date': document.getElementById('water_date').value,
        'ph': document.getElementById('water_ph').value.trim(),
        'temperature': document.getElementById('water_temp').value.trim(),
        'dissolved_oxygen': document.getElementById('water_oxygen').value.trim(),
        'next_test_date': document.getElementById('water_next').value
    };

    sendAjax('controller/saveWaterTestController.php', waterData, function(responseText){
        let response = JSON.parse(responseText);

        if(response.success){
            closeModal('waterModal');
            showWaterMessage(response.message, true);
            refreshWaterPage();
            return;
        }

        // Show the server errors under the fields
        if(response.errors){
            clearWaterErrors();
            showFieldErrors(response.errors, {
                'pond_id': 'waterPondError',
                'test_date': 'waterDateError',
                'ph': 'waterPhError',
                'temperature': 'waterTempError',
                'dissolved_oxygen': 'waterOxygenError',
                'next_test_date': 'waterNextError'
            });
        } else {
            closeModal('waterModal');
            showWaterMessage(response.message, false);
        }
    });
}

// ----- Health observation form -----

function clearHealthForm(){
    let dateField = document.getElementById('health_date');
    let preview = document.getElementById('healthPhotoPreview');

    document.getElementById('health_pond').value = "";
    dateField.value = dateField.max;
    document.getElementById('health_symptom').value = "";
    document.getElementById('health_notes').value = "";
    document.getElementById('health_photo').value = "";

    preview.style.display = 'none';
    preview.src = "";

    clearHealthErrors();
}

function openAddHealth(){
    clearHealthForm();

    // Use the pond selected at the top of the page
    let pondId = getWaterPond();
    if(pondId != "0"){
        document.getElementById('health_pond').value = pondId;
    }

    openModal('healthModal');
}

// Check the chosen image and show a preview (browser only, nothing is uploaded yet)
function previewHealthPhoto(){
    let input = document.getElementById('health_photo');
    let preview = document.getElementById('healthPhotoPreview');

    preview.style.display = 'none';
    preview.src = "";

    if(checkHealthPhoto() && input.files.length > 0){
        preview.src = URL.createObjectURL(input.files[0]);
        preview.style.display = 'block';
    }
}

// Save health observation (Ajax with the optional photo)
function saveHealth(){
    if(!validateHealthForm()){
        return;
    }

    let healthData = {
        'pond_id': document.getElementById('health_pond').value,
        'record_date': document.getElementById('health_date').value,
        'symptom': document.getElementById('health_symptom').value,
        'description': document.getElementById('health_notes').value.trim()
    };

    let formData = new FormData();
    formData.append('data', JSON.stringify(healthData));

    let photoInput = document.getElementById('health_photo');
    if(photoInput.files.length > 0){
        formData.append('photo', photoInput.files[0]);
    }

    sendAjaxForm('controller/saveHealthController.php', formData, function(responseText){
        let response = JSON.parse(responseText);

        if(response.success){
            closeModal('healthModal');
            showWaterMessage(response.message, true);
            refreshWaterPage();
            return;
        }

        // Show the server errors under the fields
        if(response.errors){
            clearHealthErrors();
            showFieldErrors(response.errors, {
                'pond_id': 'healthPondError',
                'record_date': 'healthDateError',
                'symptom': 'healthSymptomError',
                'description': 'healthNotesError',
                'photo': 'healthPhotoError'
            });
        } else {
            closeModal('healthModal');
            showWaterMessage(response.message, false);
        }
    });
}

// ----- Treatment form -----

function clearTreatmentForm(){
    let dateField = document.getElementById('treat_date');

    document.getElementById('treat_observation').value = "";
    document.getElementById('treat_text').value = "";
    dateField.value = dateField.max;
    document.getElementById('treat_followup').value = "";
    clearTreatmentErrors();
}

// observationId = observation to preselect (0 = none)
function openAddTreatment(observationId){
    clearTreatmentForm();

    // Load the latest observations into the dropdown (Ajax)
    sendAjax('controller/loadObservationOptionsController.php', {}, function(responseText){
        let select = document.getElementById('treat_observation');
        select.innerHTML = responseText;

        if(observationId > 0){
            select.value = observationId;
        }

        openModal('treatmentModal');
    });
}

// Save treatment (Ajax)
function saveTreatment(){
    if(!validateTreatmentForm()){
        return;
    }

    let treatmentData = {
        'health_record_id': document.getElementById('treat_observation').value,
        'treatment': document.getElementById('treat_text').value.trim(),
        'treatment_date': document.getElementById('treat_date').value,
        'followup_date': document.getElementById('treat_followup').value
    };

    sendAjax('controller/saveTreatmentController.php', treatmentData, function(responseText){
        let response = JSON.parse(responseText);

        if(response.success){
            closeModal('treatmentModal');
            showWaterMessage(response.message, true);
            refreshWaterPage();
            return;
        }

        // Show the server errors under the fields
        if(response.errors){
            clearTreatmentErrors();
            showFieldErrors(response.errors, {
                'health_record_id': 'treatObservationError',
                'treatment': 'treatTextError',
                'treatment_date': 'treatDateError',
                'followup_date': 'treatFollowupError'
            });
        } else {
            closeModal('treatmentModal');
            showWaterMessage(response.message, false);
        }
    });
}

// ---------- Harvest Management ----------

// Used to ignore old responses when the filters change fast
let harvestSearchId = 0;
let harvestSummaryId = 0;

function showHarvestMessage(message, success){
    showMessage('harvestMessage', message, success);
}

// Read the filter bar. Returns false when the date range is wrong
function getHarvestFilters(){
    let filters = {
        'pond_id': document.getElementById('harvestFilterPond').value,
        'species_id': document.getElementById('harvestFilterSpecies').value,
        'from': document.getElementById('harvestFilterFrom').value,
        'to': document.getElementById('harvestFilterTo').value
    };
    let filterError = document.getElementById('harvestFilterError');

    // End date must not be before the start date
    if(filters.from != "" && filters.to != "" && filters.to < filters.from){
        filterError.innerHTML = "End date must not be before the start date!";
        return false;
    }

    filterError.innerHTML = "";
    return filters;
}

// KPI cards + species-wise and pond-wise summary (Ajax)
function loadHarvestSummary(){
    let filters = getHarvestFilters();
    if(filters === false){
        return;
    }

    harvestSummaryId++;
    let thisLoad = harvestSummaryId;

    sendAjax('controller/loadHarvestSummaryController.php', filters, function(responseText){
        if(thisLoad == harvestSummaryId){
            document.getElementById('harvestSummary').innerHTML = responseText;
        }
    });
}

// Harvest history with pond / species / date filters (Ajax)
function searchHarvests(){
    let filters = getHarvestFilters();
    if(filters === false){
        return;
    }

    harvestSearchId++;
    let thisSearch = harvestSearchId;

    sendAjax('controller/searchHarvestController.php', filters, function(responseText){
        if(thisSearch == harvestSearchId){
            document.getElementById('harvestTable').innerHTML = responseText;
        }
    });
}

// Reload both parts of the page (the filters control both)
function refreshHarvestPage(){
    loadHarvestSummary();
    searchHarvests();
}

function resetHarvestFilters(){
    document.getElementById('harvestFilterPond').value = "0";
    document.getElementById('harvestFilterSpecies').value = "0";
    document.getElementById('harvestFilterFrom').value = "";
    document.getElementById('harvestFilterTo').value = "";
    refreshHarvestPage();
}

// Empty the Add Harvest form
function clearHarvestForm(){
    let dateField = document.getElementById('harvest_date');

    document.getElementById('harvest_pond').value = "";
    document.getElementById('harvest_species').value = "";
    dateField.value = dateField.max;
    document.getElementById('harvest_total').value = "";
    document.getElementById('harvest_rejected').value = "0";
    document.getElementById('harvestSaleable').value = "0.00 kg";
    document.getElementById('harvest_price').value = "";
    document.getElementById('harvestValue').value = "Tk 0.00";
    document.getElementById('harvest_count').value = "";

    currentHarvestStock = null;
    harvestNoStocking = false;
    clearHarvestErrors();
}

function openAddHarvest(){
    clearHarvestForm();
    openModal('harvestModal');
}

// Get the estimated stock of the selected pond + species (Ajax)
function loadHarvestStock(){
    let pondId = document.getElementById('harvest_pond').value;
    let speciesId = document.getElementById('harvest_species').value;

    currentHarvestStock = null;
    harvestNoStocking = false;
    updateHarvestStockHint();

    if(pondId == "" || speciesId == ""){
        return;
    }

    sendAjax('controller/getHarvestStockController.php', {'pond_id': pondId, 'species_id': speciesId}, function(responseText){
        let response = JSON.parse(responseText);

        // Ignore the answer if another pond or species was selected in the meantime
        if(document.getElementById('harvest_pond').value != pondId || document.getElementById('harvest_species').value != speciesId){
            return;
        }

        if(response.success){
            if(response.has_stock){
                currentHarvestStock = response.estimate;
            } else {
                harvestNoStocking = true;
            }
        }
        updateHarvestStockHint();
    });
}

// Save harvest record (Ajax)
function saveHarvest(){
    if(!validateHarvestForm()){
        return;
    }

    let harvestData = {
        'pond_id': document.getElementById('harvest_pond').value,
        'species_id': document.getElementById('harvest_species').value,
        'harvest_date': document.getElementById('harvest_date').value,
        'total_kg': document.getElementById('harvest_total').value.trim(),
        'rejected_kg': document.getElementById('harvest_rejected').value.trim(),
        'price_per_kg': document.getElementById('harvest_price').value.trim(),
        'harvested_count': document.getElementById('harvest_count').value.trim()
    };

    sendAjax('controller/saveHarvestController.php', harvestData, function(responseText){
        let response = JSON.parse(responseText);

        if(response.success){
            closeModal('harvestModal');
            showHarvestMessage(response.message, true);
            refreshHarvestPage();
            return;
        }

        // Show the server errors under the fields
        if(response.errors){
            clearHarvestErrors();
            showFieldErrors(response.errors, {
                'pond_id': 'harvestPondError',
                'species_id': 'harvestSpeciesError',
                'harvest_date': 'harvestDateError',
                'total_kg': 'harvestTotalError',
                'rejected_kg': 'harvestRejectedError',
                'price_per_kg': 'harvestPriceError',
                'harvested_count': 'harvestCountError'
            });
        } else {
            closeModal('harvestModal');
            showHarvestMessage(response.message, false);
        }
    });
}

// ---------- Inventory ----------

// Used to ignore old responses when the filters change fast
let inventorySearchId = 0;
let inventorySummaryId = 0;
let movementSearchId = 0;

function showInventoryMessage(message, success){
    showMessage('inventoryMessage', message, success);
}

// Low stock banner + summary cards (Ajax)
function loadInventorySummary(){
    inventorySummaryId++;
    let thisLoad = inventorySummaryId;

    sendAjax('controller/loadInventorySummaryController.php', {}, function(responseText){
        if(thisLoad == inventorySummaryId){
            document.getElementById('inventorySummary').innerHTML = responseText;
        }
    });
}

// Search stock items by name, category and stock level (Ajax)
function searchInventory(){
    let keyword = document.getElementById('invKeyword').value.trim();
    let category = document.getElementById('invFilterCategory').value;
    let status = document.getElementById('invFilterStatus').value;

    inventorySearchId++;
    let thisSearch = inventorySearchId;

    sendAjax('controller/searchInventoryController.php', {'keyword': keyword, 'category': category, 'status': status}, function(responseText){
        if(thisSearch == inventorySearchId){
            document.getElementById('inventoryTable').innerHTML = responseText;
        }
    });
}

function resetInventoryFilters(){
    document.getElementById('invKeyword').value = "";
    document.getElementById('invFilterCategory').value = "";
    document.getElementById('invFilterStatus').value = "";
    searchInventory();
}

// Movement history with item / type / date filters (Ajax)
function searchMovements(){
    let filters = {
        'item_id': document.getElementById('moveFilterItem').value,
        'type': document.getElementById('moveFilterType').value,
        'from': document.getElementById('moveFilterFrom').value,
        'to': document.getElementById('moveFilterTo').value
    };
    let filterError = document.getElementById('movementFilterError');

    // End date must not be before the start date
    if(filters.from != "" && filters.to != "" && filters.to < filters.from){
        filterError.innerHTML = "End date must not be before the start date!";
        return;
    }
    filterError.innerHTML = "";

    movementSearchId++;
    let thisSearch = movementSearchId;

    sendAjax('controller/searchMovementController.php', filters, function(responseText){
        if(thisSearch == movementSearchId){
            document.getElementById('movementTable').innerHTML = responseText;
        }
    });
}

function resetMovementFilters(){
    document.getElementById('moveFilterItem').value = "0";
    document.getElementById('moveFilterType').value = "";
    document.getElementById('moveFilterFrom').value = "";
    document.getElementById('moveFilterTo').value = "";
    searchMovements();
}

// Fill the item filter of the movement history (keeps the selected item)
function loadMovementItemFilter(){
    sendAjax('controller/loadInventoryOptionsController.php', {'mode': 'filter'}, function(responseText){
        let select = document.getElementById('moveFilterItem');
        let selected = select.value;

        select.innerHTML = responseText;
        select.value = selected;

        // The selected item no longer exists
        if(select.value == ""){
            select.value = "0";
        }
    });
}

// Reload every part of the page
function refreshInventoryPage(){
    loadInventorySummary();
    searchInventory();
    loadMovementItemFilter();
    searchMovements();
}

// ----- Add Item form -----

function clearItemForm(){
    document.getElementById('inv_name').value = "";
    document.getElementById('inv_category').value = "";
    document.getElementById('inv_unit').value = "";
    document.getElementById('inv_opening').value = "0";
    document.getElementById('inv_reorder').value = "0";
    clearItemErrors();
}

function openAddItem(){
    clearItemForm();
    openModal('itemModal');
}

// Save inventory item (Ajax)
function saveInventoryItem(){
    if(!validateItemForm()){
        return;
    }

    let itemData = {
        'item_name': document.getElementById('inv_name').value.trim(),
        'category': document.getElementById('inv_category').value,
        'unit': document.getElementById('inv_unit').value,
        'opening_quantity': document.getElementById('inv_opening').value.trim(),
        'reorder_level': document.getElementById('inv_reorder').value.trim()
    };

    sendAjax('controller/saveInventoryItemController.php', itemData, function(responseText){
        let response = JSON.parse(responseText);

        if(response.success){
            closeModal('itemModal');
            showInventoryMessage(response.message, true);
            refreshInventoryPage();
            return;
        }

        // Show the server errors under the fields
        if(response.errors){
            clearItemErrors();
            showFieldErrors(response.errors, {
                'item_name': 'invNameError',
                'category': 'invCategoryError',
                'unit': 'invUnitError',
                'opening_quantity': 'invOpeningError',
                'reorder_level': 'invReorderError'
            });
        } else {
            closeModal('itemModal');
            showInventoryMessage(response.message, false);
        }
    });
}

// ----- Add Purchase form -----

function clearPurchaseForm(){
    let dateField = document.getElementById('pur_date');

    document.getElementById('pur_item').value = "";
    dateField.value = dateField.max;
    document.getElementById('pur_quantity').value = "";
    document.getElementById('pur_cost').value = "";
    document.getElementById('purTotal').value = "Tk 0.00";
    document.getElementById('purUnitHint').innerHTML = "";
    clearPurchaseErrors();
}

// itemId = item to preselect (0 = none)
function openAddPurchase(itemId){
    clearPurchaseForm();

    // Load the items (with their current stock) into the dropdown (Ajax)
    sendAjax('controller/loadInventoryOptionsController.php', {'mode': 'form'}, function(responseText){
        let select = document.getElementById('pur_item');
        select.innerHTML = responseText;

        if(itemId > 0){
            select.value = itemId;
        }

        updatePurchaseInfo();
        openModal('purchaseModal');
    });
}

// Save purchase (Ajax)
function savePurchase(){
    if(!validatePurchaseForm()){
        return;
    }

    let purchaseData = {
        'item_id': document.getElementById('pur_item').value,
        'movement_date': document.getElementById('pur_date').value,
        'quantity': document.getElementById('pur_quantity').value.trim(),
        'unit_cost': document.getElementById('pur_cost').value.trim()
    };

    sendAjax('controller/savePurchaseController.php', purchaseData, function(responseText){
        let response = JSON.parse(responseText);

        if(response.success){
            closeModal('purchaseModal');
            showInventoryMessage(response.message, true);
            refreshInventoryPage();
            return;
        }

        // Show the server errors under the fields
        if(response.errors){
            clearPurchaseErrors();
            showFieldErrors(response.errors, {
                'item_id': 'purItemError',
                'movement_date': 'purDateError',
                'quantity': 'purQuantityError',
                'unit_cost': 'purCostError'
            });
        } else {
            closeModal('purchaseModal');
            showInventoryMessage(response.message, false);
        }
    });
}

// ----- Use Stock form -----

function clearUseForm(){
    let dateField = document.getElementById('use_date');

    document.getElementById('use_item').value = "";
    dateField.value = dateField.max;
    document.getElementById('use_quantity').value = "";
    document.getElementById('use_purpose').value = "";

    currentUseStock = null;
    currentUseUnit = "";
    updateUseStockHint();
    clearUseErrors();
}

// itemId = item to preselect (0 = none)
function openUseStock(itemId){
    clearUseForm();

    // Load the items (with their current stock) into the dropdown (Ajax)
    sendAjax('controller/loadInventoryOptionsController.php', {'mode': 'form'}, function(responseText){
        let select = document.getElementById('use_item');
        select.innerHTML = responseText;

        if(itemId > 0){
            select.value = itemId;
        }

        updateUseStockInfo();
        openModal('useModal');
    });
}

// Save stock usage (Ajax)
function saveUsage(){
    if(!validateUseForm()){
        return;
    }

    let usageData = {
        'item_id': document.getElementById('use_item').value,
        'movement_date': document.getElementById('use_date').value,
        'quantity': document.getElementById('use_quantity').value.trim(),
        'purpose': document.getElementById('use_purpose').value.trim()
    };

    sendAjax('controller/saveUsageController.php', usageData, function(responseText){
        let response = JSON.parse(responseText);

        if(response.success){
            closeModal('useModal');
            showInventoryMessage(response.message, true);
            refreshInventoryPage();
            return;
        }

        // Show the server errors under the fields
        if(response.errors){
            clearUseErrors();
            showFieldErrors(response.errors, {
                'item_id': 'useItemError',
                'movement_date': 'useDateError',
                'quantity': 'useQuantityError',
                'purpose': 'usePurposeError'
            });
        } else {
            closeModal('useModal');
            showInventoryMessage(response.message, false);
        }
    });
}

// ---------- Sales & Customers ----------

// Used to ignore old responses when the filters change fast
let salesSearchId = 0;
let salesSummaryId = 0;
let customerSearchId = 0;

function showSalesMessage(message, success){
    showMessage('salesMessage', message, success);
}

// The 4 cards at the top of the page (Ajax)
function loadSalesSummary(){
    salesSummaryId++;
    let thisLoad = salesSummaryId;

    sendAjax('controller/loadSalesSummaryController.php', {}, function(responseText){
        if(thisLoad == salesSummaryId){
            document.getElementById('salesSummary').innerHTML = responseText;
        }
    });
}

// Read the sales filter bar. Returns false when the date range is wrong
function getSalesFilters(){
    let filters = {
        'customer_id': document.getElementById('salesFilterCustomer').value,
        'status': document.getElementById('salesFilterStatus').value,
        'from': document.getElementById('salesFilterFrom').value,
        'to': document.getElementById('salesFilterTo').value
    };
    let filterError = document.getElementById('salesFilterError');

    // End date must not be before the start date
    if(filters.from != "" && filters.to != "" && filters.to < filters.from){
        filterError.innerHTML = "End date must not be before the start date!";
        return false;
    }

    filterError.innerHTML = "";
    return filters;
}

// Sales table with customer / payment status / date filters (Ajax)
function searchSales(){
    let filters = getSalesFilters();
    if(filters === false){
        return;
    }

    salesSearchId++;
    let thisSearch = salesSearchId;

    sendAjax('controller/searchSalesController.php', filters, function(responseText){
        if(thisSearch == salesSearchId){
            document.getElementById('salesTable').innerHTML = responseText;
        }
    });
}

// Show only today's sales (daily total and dues)
function setSalesToday(){
    let from = document.getElementById('salesFilterFrom');
    let to = document.getElementById('salesFilterTo');

    from.value = from.max;
    to.value = to.max;
    searchSales();
}

function resetSalesFilters(){
    document.getElementById('salesFilterCustomer').value = "0";
    document.getElementById('salesFilterStatus').value = "";
    document.getElementById('salesFilterFrom').value = "";
    document.getElementById('salesFilterTo').value = "";
    searchSales();
}

// Customer table with name / phone search and category filter (Ajax)
function searchCustomers(){
    let keyword = document.getElementById('custKeyword').value.trim();
    let category = document.getElementById('custFilterCategory').value;

    customerSearchId++;
    let thisSearch = customerSearchId;

    sendAjax('controller/searchCustomerController.php', {'keyword': keyword, 'category': category}, function(responseText){
        if(thisSearch == customerSearchId){
            document.getElementById('customerTable').innerHTML = responseText;
        }
    });
}

function resetCustomerFilters(){
    document.getElementById('custKeyword').value = "";
    document.getElementById('custFilterCategory').value = "";
    searchCustomers();
}

// Fill the customer filter of the sales table (keeps the selected customer)
function loadSalesCustomerFilter(){
    sendAjax('controller/loadCustomerOptionsController.php', {'mode': 'filter'}, function(responseText){
        let select = document.getElementById('salesFilterCustomer');
        let selected = select.value;

        select.innerHTML = responseText;
        select.value = selected;

        // The selected customer no longer exists
        if(select.value == ""){
            select.value = "0";
        }
    });
}

// Reload every part of the page
function refreshSalesPage(){
    loadSalesSummary();
    searchSales();
    loadSalesCustomerFilter();
    searchCustomers();
}

// ----- Customer form -----

function clearCustomerForm(){
    document.getElementById('cust_id').value = "0";
    document.getElementById('cust_name').value = "";
    document.getElementById('cust_phone').value = "";
    document.getElementById('cust_email').value = "";
    document.getElementById('cust_category').value = "retail";
    document.getElementById('cust_address').value = "";
    clearCustomerErrors();
}

function openAddCustomer(){
    clearCustomerForm();
    document.getElementById('custModalTitle').innerHTML = "Add Customer";
    openModal('customerModal');
}

// Load the customer into the form (Ajax) and open the modal
function openEditCustomer(customerId){
    sendAjax('controller/getCustomerController.php', {'customer_id': customerId}, function(responseText){
        let response = JSON.parse(responseText);

        if(!response.success){
            showSalesMessage(response.message, false);
            return;
        }

        clearCustomerForm();
        document.getElementById('cust_id').value = response.customer.id;
        document.getElementById('cust_name').value = response.customer.customer_name;
        document.getElementById('cust_phone').value = response.customer.phone;
        document.getElementById('cust_email').value = response.customer.email ? response.customer.email : "";
        document.getElementById('cust_category').value = response.customer.category;
        document.getElementById('cust_address').value = response.customer.address ? response.customer.address : "";

        document.getElementById('custModalTitle').innerHTML = "Edit Customer";
        openModal('customerModal');
    });
}

// Save customer (Add or Edit) (Ajax)
function saveCustomer(){
    if(!validateCustomerForm()){
        return;
    }

    let customerData = {
        'customer_id': document.getElementById('cust_id').value,
        'customer_name': document.getElementById('cust_name').value.trim(),
        'phone': document.getElementById('cust_phone').value.trim(),
        'email': document.getElementById('cust_email').value.trim(),
        'category': document.getElementById('cust_category').value,
        'address': document.getElementById('cust_address').value.trim()
    };

    sendAjax('controller/saveCustomerController.php', customerData, function(responseText){
        let response = JSON.parse(responseText);

        if(response.success){
            closeModal('customerModal');
            showSalesMessage(response.message, true);
            refreshSalesPage();
            return;
        }

        // Show the server errors under the fields
        if(response.errors){
            clearCustomerErrors();
            showFieldErrors(response.errors, {
                'customer_name': 'custNameError',
                'phone': 'custPhoneError',
                'email': 'custEmailError',
                'category': 'custCategoryError',
                'address': 'custAddressError'
            });
        } else {
            closeModal('customerModal');
            showSalesMessage(response.message, false);
        }
    });
}

// Customer details panel: profile + totals + sales of this customer (Ajax)
function viewCustomer(customerId){
    sendAjax('controller/getCustomerDetailsController.php', {'customer_id': customerId}, function(responseText){
        document.getElementById('customerDetails').innerHTML = responseText;
        openModal('customerViewModal');
    });
}

// ----- Create Sale form -----

function clearSaleForm(){
    let dateField = document.getElementById('sale_date');
    let paidField = document.getElementById('sale_paid');

    document.getElementById('sale_customer').value = "";
    document.getElementById('sale_species').value = "";
    dateField.value = dateField.max;
    document.getElementById('sale_weight').value = "";
    document.getElementById('sale_price').value = "";
    document.getElementById('sale_state').value = "paid";

    paidField.readOnly = true;
    paidField.value = "0.00";

    calculateSaleAmounts();
    clearSaleErrors();
}

function openCreateSale(){
    clearSaleForm();

    // Load the customers into the dropdown (Ajax)
    sendAjax('controller/loadCustomerOptionsController.php', {'mode': 'form'}, function(responseText){
        let select = document.getElementById('sale_customer');
        select.innerHTML = responseText;

        // Only the "Select Customer" option is there
        if(select.options.length <= 1){
            document.getElementById('saleCustomerError').innerHTML = "No customers yet. Add a customer in the Customers tab first.";
        }

        openModal('saleModal');
    });
}

// Save sale (Ajax)
function saveSale(){
    if(!validateSaleForm()){
        return;
    }

    let saleData = {
        'customer_id': document.getElementById('sale_customer').value,
        'species_id': document.getElementById('sale_species').value,
        'sale_date': document.getElementById('sale_date').value,
        'weight_kg': document.getElementById('sale_weight').value.trim(),
        'price_per_kg': document.getElementById('sale_price').value.trim(),
        'payment_state': document.getElementById('sale_state').value,
        'paid_amount': document.getElementById('sale_paid').value.trim()
    };

    sendAjax('controller/saveSaleController.php', saleData, function(responseText){
        let response = JSON.parse(responseText);

        if(response.success){
            closeModal('saleModal');
            showSalesMessage(response.message, true);
            refreshSalesPage();
            return;
        }

        // Show the server errors under the fields
        if(response.errors){
            clearSaleErrors();
            showFieldErrors(response.errors, {
                'customer_id': 'saleCustomerError',
                'species_id': 'saleSpeciesError',
                'sale_date': 'saleDateError',
                'weight_kg': 'saleWeightError',
                'price_per_kg': 'salePriceError',
                'payment_state': 'saleStateError',
                'paid_amount': 'salePaidError'
            });
        } else {
            closeModal('saleModal');
            showSalesMessage(response.message, false);
        }
    });
}

// ----- Receipt -----

// Load the receipt of a sale (Ajax) and open the receipt panel
function openReceipt(saleId){
    sendAjax('controller/getReceiptController.php', {'sale_id': saleId}, function(responseText){
        document.getElementById('receiptContent').innerHTML = responseText;
        openModal('receiptModal');
    });
}

// Print only the receipt (the print rules in style.css hide the rest of the page)
function printReceipt(){
    document.body.classList.add('printing-receipt');
    window.print();
    document.body.classList.remove('printing-receipt');
}

// ---------- Expense & Profit ----------

// Used to ignore old responses when the filters change fast
let financeSummaryId = 0;
let expenseSearchId = 0;
let pondCostId = 0;

function showFinanceMessage(message, success){
    showMessage('financeMessage', message, success);
}

// Read the period (From / To) at the top of the page. Returns false when the date range is wrong
function getFinancePeriod(){
    let period = {
        'from': document.getElementById('financeFrom').value,
        'to': document.getElementById('financeTo').value
    };
    let periodError = document.getElementById('financePeriodError');

    // End date must not be before the start date
    if(period.from != "" && period.to != "" && period.to < period.from){
        periodError.innerHTML = "End date must not be before the start date!";
        return false;
    }

    periodError.innerHTML = "";
    return period;
}

// Income, expense, net profit and the category table for the period (Ajax)
function loadFinanceSummary(){
    let period = getFinancePeriod();
    if(period === false){
        return;
    }

    financeSummaryId++;
    let thisLoad = financeSummaryId;

    sendAjax('controller/loadFinanceSummaryController.php', period, function(responseText){
        if(thisLoad == financeSummaryId){
            document.getElementById('financeSummary').innerHTML = responseText;
        }
    });
}

// Expense list with category / pond filters and the period (Ajax)
function searchExpenses(){
    let period = getFinancePeriod();
    if(period === false){
        return;
    }

    let filters = {
        'category': document.getElementById('expFilterCategory').value,
        'pond_id': document.getElementById('expFilterPond').value,
        'from': period.from,
        'to': period.to
    };

    expenseSearchId++;
    let thisSearch = expenseSearchId;

    sendAjax('controller/searchExpenseController.php', filters, function(responseText){
        if(thisSearch == expenseSearchId){
            document.getElementById('expenseTable').innerHTML = responseText;
        }
    });
}

// Pond-wise costs for the period (Ajax)
function loadPondCosts(){
    let period = getFinancePeriod();
    if(period === false){
        return;
    }

    pondCostId++;
    let thisLoad = pondCostId;

    sendAjax('controller/loadPondCostController.php', period, function(responseText){
        if(thisLoad == pondCostId){
            document.getElementById('pondCostTable').innerHTML = responseText;
        }
    });
}

// Reload every part of the page (the period controls all of them)
function refreshFinancePage(){
    loadFinanceSummary();
    searchExpenses();
    loadPondCosts();
}

// Period = first day of this month until today
function setFinanceThisMonth(){
    let from = document.getElementById('financeFrom');
    let to = document.getElementById('financeTo');

    // The max attribute holds today's date (YYYY-MM-DD)
    from.value = from.max.substr(0, 8) + "01";
    to.value = to.max;
    refreshFinancePage();
}

function resetFinancePeriod(){
    document.getElementById('financeFrom').value = "";
    document.getElementById('financeTo').value = "";
    refreshFinancePage();
}

function resetExpenseFilters(){
    document.getElementById('expFilterCategory').value = "";
    document.getElementById('expFilterPond').value = "0";
    searchExpenses();
}

// ----- Add Expense form -----

function clearExpenseForm(){
    let dateField = document.getElementById('exp_date');

    dateField.value = dateField.max;
    document.getElementById('exp_category').value = "";
    document.getElementById('exp_pond').value = "";
    document.getElementById('exp_amount').value = "";
    document.getElementById('exp_description').value = "";
    clearExpenseErrors();
}

function openAddExpense(){
    clearExpenseForm();
    openModal('expenseModal');
}

// Save expense (Ajax)
function saveExpense(){
    if(!validateExpenseForm()){
        return;
    }

    let expenseData = {
        'expense_date': document.getElementById('exp_date').value,
        'category': document.getElementById('exp_category').value,
        'pond_id': document.getElementById('exp_pond').value,
        'amount': document.getElementById('exp_amount').value.trim(),
        'description': document.getElementById('exp_description').value.trim()
    };

    sendAjax('controller/saveExpenseController.php', expenseData, function(responseText){
        let response = JSON.parse(responseText);

        if(response.success){
            closeModal('expenseModal');
            showFinanceMessage(response.message, true);
            refreshFinancePage();
            return;
        }

        // Show the server errors under the fields
        if(response.errors){
            clearExpenseErrors();
            showFieldErrors(response.errors, {
                'expense_date': 'expDateError',
                'category': 'expCategoryError',
                'pond_id': 'expPondError',
                'amount': 'expAmountError',
                'description': 'expDescError'
            });
        } else {
            closeModal('expenseModal');
            showFinanceMessage(response.message, false);
        }
    });
}

// ---------- Employee Management ----------

// Used to ignore old responses when the filters change fast
let employeeSummaryId = 0;
let employeeSearchId = 0;
let dutySearchId = 0;
let attendanceLoadId = 0;
let salaryLoadId = 0;

function showEmployeeMessage(message, success){
    showMessage('employeeMessage', message, success);
}

// The 4 cards at the top of the page (Ajax)
function loadEmployeeSummary(){
    employeeSummaryId++;
    let thisLoad = employeeSummaryId;

    sendAjax('controller/loadEmployeeSummaryController.php', {}, function(responseText){
        if(thisLoad == employeeSummaryId){
            document.getElementById('employeeSummary').innerHTML = responseText;
        }
    });
}

// Search employees by name or phone + job role + status (Ajax) - runs on every key press / filter change
function searchEmployees(){
    let keyword = document.getElementById('empKeyword').value.trim();
    let role = document.getElementById('empFilterRole').value;
    let status = document.getElementById('empFilterStatus').value;

    employeeSearchId++;
    let thisSearch = employeeSearchId;

    sendAjax('controller/searchEmployeeController.php', {'keyword': keyword, 'role': role, 'status': status}, function(responseText){
        if(thisSearch == employeeSearchId){
            document.getElementById('employeeTable').innerHTML = responseText;
        }
    });
}

function resetEmployeeFilters(){
    document.getElementById('empKeyword').value = "";
    document.getElementById('empFilterRole').value = "";
    document.getElementById('empFilterStatus').value = "";
    searchEmployees();
}

// Duty table with employee + date filters (Ajax)
function searchDuties(){
    let employeeId = document.getElementById('dutyFilterEmployee').value;
    let date = document.getElementById('dutyFilterDate').value;

    dutySearchId++;
    let thisSearch = dutySearchId;

    sendAjax('controller/searchDutyController.php', {'employee_id': employeeId, 'date': date}, function(responseText){
        if(thisSearch == dutySearchId){
            document.getElementById('dutyTable').innerHTML = responseText;
        }
    });
}

// Show only today's duties
function setDutyToday(){
    let field = document.getElementById('dutyFilterDate');

    field.value = field.getAttribute('data-today');
    searchDuties();
}

function resetDutyFilters(){
    document.getElementById('dutyFilterEmployee').value = "0";
    document.getElementById('dutyFilterDate').value = "";
    searchDuties();
}

// Fill the employee filter of the duty table (keeps the selected employee)
function loadDutyEmployeeFilter(){
    sendAjax('controller/loadEmployeeOptionsController.php', {'mode': 'filter'}, function(responseText){
        let select = document.getElementById('dutyFilterEmployee');
        let selected = select.value;

        select.innerHTML = responseText;
        select.value = selected;

        // The selected employee no longer exists
        if(select.value == ""){
            select.value = "0";
        }
    });
}

// Attendance of the selected date (Ajax)
function loadAttendance(){
    let date = document.getElementById('attDate').value;

    attendanceLoadId++;
    let thisLoad = attendanceLoadId;

    sendAjax('controller/loadAttendanceController.php', {'date': date}, function(responseText){
        if(thisLoad == attendanceLoadId){
            document.getElementById('attendanceTable').innerHTML = responseText;
        }
    });
}

function setAttendanceToday(){
    let field = document.getElementById('attDate');

    field.value = field.max;
    loadAttendance();
}

// Salary list of the selected month (Ajax)
function loadSalary(){
    let month = document.getElementById('salaryMonth').value;

    salaryLoadId++;
    let thisLoad = salaryLoadId;

    sendAjax('controller/loadSalaryController.php', {'month': month}, function(responseText){
        if(thisLoad == salaryLoadId){
            document.getElementById('salaryTable').innerHTML = responseText;
        }
    });
}

// Reload every part of the page
function refreshEmployeePage(){
    loadEmployeeSummary();
    searchEmployees();
    loadDutyEmployeeFilter();
    searchDuties();
    loadAttendance();
    loadSalary();
}

// ----- Employee form -----

function clearEmployeeForm(){
    let joinedField = document.getElementById('emp_joined');

    document.getElementById('emp_id').value = "0";
    document.getElementById('emp_name').value = "";
    document.getElementById('emp_phone').value = "";
    document.getElementById('emp_role').value = "";
    joinedField.value = joinedField.max;
    document.getElementById('emp_salary').value = "";
    clearEmployeeErrors();
}

function openAddEmployee(){
    clearEmployeeForm();
    document.getElementById('empModalTitle').innerHTML = "Add Employee";
    openModal('employeeModal');
}

// Load the employee into the form (Ajax) and open the modal
function openEditEmployee(employeeId){
    sendAjax('controller/getEmployeeController.php', {'employee_id': employeeId}, function(responseText){
        let response = JSON.parse(responseText);

        if(!response.success){
            showEmployeeMessage(response.message, false);
            return;
        }

        clearEmployeeForm();
        document.getElementById('emp_id').value = response.employee.id;
        document.getElementById('emp_name').value = response.employee.full_name;
        document.getElementById('emp_phone').value = response.employee.phone;
        document.getElementById('emp_role').value = response.employee.job_role;
        document.getElementById('emp_joined').value = response.employee.joining_date;
        document.getElementById('emp_salary').value = response.employee.salary;

        document.getElementById('empModalTitle').innerHTML = "Edit Employee";
        openModal('employeeModal');
    });
}

// Save employee (Add or Edit) (Ajax)
function saveEmployee(){
    if(!validateEmployeeForm()){
        return;
    }

    let employeeData = {
        'employee_id': document.getElementById('emp_id').value,
        'full_name': document.getElementById('emp_name').value.trim(),
        'phone': document.getElementById('emp_phone').value.trim(),
        'job_role': document.getElementById('emp_role').value,
        'joining_date': document.getElementById('emp_joined').value,
        'salary': document.getElementById('emp_salary').value.trim()
    };

    sendAjax('controller/saveEmployeeController.php', employeeData, function(responseText){
        let response = JSON.parse(responseText);

        if(response.success){
            closeModal('employeeModal');
            showEmployeeMessage(response.message, true);
            refreshEmployeePage();
            return;
        }

        // Show the server errors under the fields
        if(response.errors){
            clearEmployeeErrors();
            showFieldErrors(response.errors, {
                'full_name': 'empNameError',
                'phone': 'empPhoneError',
                'job_role': 'empRoleError',
                'joining_date': 'empJoinedError',
                'salary': 'empSalaryError'
            });
        } else {
            closeModal('employeeModal');
            showEmployeeMessage(response.message, false);
        }
    });
}

// Deactivate / Activate employee (Ajax)
function changeEmployeeStatus(employeeId, status){
    if(status == 'inactive'){
        if(!confirm("Deactivate this employee? All records are kept, but the employee will not appear in the duty, attendance and salary lists.")){
            return;
        }
    }

    sendAjax('controller/updateEmployeeStatusController.php', {'employee_id': employeeId, 'status': status}, function(responseText){
        let response = JSON.parse(responseText);
        showEmployeeMessage(response.message, response.success);
        refreshEmployeePage();
    });
}

// ----- Assign Duty form -----

function clearDutyForm(){
    let dateField = document.getElementById('duty_date');

    document.getElementById('duty_employee').value = "";
    dateField.value = dateField.getAttribute('data-today');
    document.getElementById('duty_pond').value = "";
    document.getElementById('duty_text').value = "";
    clearDutyErrors();
}

function openAssignDuty(){
    clearDutyForm();

    // Load the active employees into the dropdown (Ajax)
    sendAjax('controller/loadEmployeeOptionsController.php', {'mode': 'duty'}, function(responseText){
        let select = document.getElementById('duty_employee');
        select.innerHTML = responseText;

        // Only the "Select Employee" option is there
        if(select.options.length <= 1){
            document.getElementById('dutyEmployeeError').innerHTML = "No active employees. Add or activate an employee first.";
        }

        openModal('dutyModal');
    });
}

// Save duty (Ajax)
function saveDuty(){
    if(!validateDutyForm()){
        return;
    }

    let dutyData = {
        'employee_id': document.getElementById('duty_employee').value,
        'duty_date': document.getElementById('duty_date').value,
        'pond_id': document.getElementById('duty_pond').value,
        'description': document.getElementById('duty_text').value.trim()
    };

    sendAjax('controller/saveDutyController.php', dutyData, function(responseText){
        let response = JSON.parse(responseText);

        if(response.success){
            closeModal('dutyModal');
            showEmployeeMessage(response.message, true);
            searchDuties();
            return;
        }

        // Show the server errors under the fields
        if(response.errors){
            clearDutyErrors();
            showFieldErrors(response.errors, {
                'employee_id': 'dutyEmployeeError',
                'duty_date': 'dutyDateError',
                'pond_id': 'dutyPondError',
                'description': 'dutyTextError'
            });
        } else {
            closeModal('dutyModal');
            showEmployeeMessage(response.message, false);
        }
    });
}

// ----- Attendance -----

// Save the status chosen in the dropdown of one employee (Ajax)
function setAttendance(employeeId){
    let status = document.getElementById('att_' + employeeId).value;
    let date = document.getElementById('attDate').value;

    // "Not marked" is not a status
    if(status == ""){
        return;
    }

    sendAjax('controller/saveAttendanceController.php', {'employee_id': employeeId, 'date': date, 'status': status}, function(responseText){
        let response = JSON.parse(responseText);

        showEmployeeMessage(response.message, response.success);

        // Reload the rows (this also puts the old status back when the save failed)
        loadAttendance();
        loadEmployeeSummary();
        loadSalary();
    });
}

// Mark every employee that has no record on the selected date as present (Ajax)
function markAllPresent(){
    let date = document.getElementById('attDate').value;

    if(!confirm("Mark all employees without a record as Present for " + date + "? Existing records will not be changed.")){
        return;
    }

    sendAjax('controller/markAllPresentController.php', {'date': date}, function(responseText){
        let response = JSON.parse(responseText);

        showEmployeeMessage(response.message, response.success);
        loadAttendance();
        loadEmployeeSummary();
        loadSalary();
    });
}

// ---------- Reports & Analytics ----------

// The tab that is open (Export CSV and Print use it)
let activeReportTab = 'profit';

// Period and pond of the last Apply (the tables show these filters, even if the inputs were changed after)
let lastReportContext = {'period': 'all time', 'pond': 'All Ponds'};

// Used to ignore old responses when Apply is clicked fast
let reportProfitId = 0;
let reportProductionId = 0;
let reportFeedId = 0;
let reportGrowthId = 0;

let reportTitles = {
    'profit': 'Monthly Profit and Loss',
    'production': 'Pond-wise Production',
    'feed': 'Feed Cost by Pond',
    'growth': 'Fish Growth (DEMO DATA)'
};

let reportFileNames = {
    'profit': 'profit-loss',
    'production': 'production',
    'feed': 'feed-cost',
    'growth': 'growth-demo'
};

let reportContainers = {
    'profit': 'reportProfit',
    'production': 'reportProduction',
    'feed': 'reportFeed',
    'growth': 'reportGrowth'
};

function showReportMessage(message, success){
    showMessage('reportMessage', message, success);
}

// Switch between the report tabs
function showReportTab(tabName){
    let tabs = ['profit', 'production', 'feed', 'growth'];

    for(let i = 0; i < tabs.length; i++){
        document.getElementById('tab_' + tabs[i]).classList.remove('active');
        document.getElementById('btn_' + tabs[i]).classList.remove('active');
    }

    document.getElementById('tab_' + tabName).classList.add('active');
    document.getElementById('btn_' + tabName).classList.add('active');

    activeReportTab = tabName;
}

// Read the filters. Returns false when the date range is wrong
function getReportFilters(){
    if(!checkReportPeriod()){
        return false;
    }

    return {
        'pond_id': document.getElementById('reportPond').value,
        'from': document.getElementById('reportFrom').value,
        'to': document.getElementById('reportTo').value
    };
}

// Period as text: "all time", "from X", "up to Y" or "X to Y"
function getReportPeriodText(from, to){
    if(from != "" && to != ""){
        return from + " to " + to;
    } else if(from != ""){
        return "from " + from;
    } else if(to != ""){
        return "up to " + to;
    }
    return "all time";
}

function loadProfitReport(filters){
    reportProfitId++;
    let thisLoad = reportProfitId;

    sendAjax('controller/loadProfitLossController.php', filters, function(responseText){
        if(thisLoad == reportProfitId){
            document.getElementById('reportProfit').innerHTML = responseText;
        }
    });
}

function loadProductionReport(filters){
    reportProductionId++;
    let thisLoad = reportProductionId;

    sendAjax('controller/loadProductionController.php', filters, function(responseText){
        if(thisLoad == reportProductionId){
            document.getElementById('reportProduction').innerHTML = responseText;
        }
    });
}

function loadFeedReport(filters){
    reportFeedId++;
    let thisLoad = reportFeedId;

    sendAjax('controller/loadFeedCostController.php', filters, function(responseText){
        if(thisLoad == reportFeedId){
            document.getElementById('reportFeed').innerHTML = responseText;
        }
    });
}

// Apply: check the filters, remember them and load the three filtered reports (Ajax)
function applyReport(){
    let filters = getReportFilters();
    if(filters === false){
        return;
    }

    let pondSelect = document.getElementById('reportPond');

    lastReportContext = {
        'period': getReportPeriodText(filters.from, filters.to),
        'pond': pondSelect.options[pondSelect.selectedIndex].text
    };

    loadProfitReport(filters);
    loadProductionReport(filters);
    loadFeedReport(filters);
}

// Reset: back to the default (all dates, all ponds)
function resetReport(){
    document.getElementById('reportFrom').value = "";
    document.getElementById('reportTo').value = "";
    document.getElementById('reportPond').value = "0";
    document.getElementById('reportPeriodError').innerHTML = "";
    applyReport();
}

// Period = first day of this month until today
function setReportThisMonth(){
    let from = document.getElementById('reportFrom');
    let to = document.getElementById('reportTo');

    // The max attribute holds today's date (YYYY-MM-DD)
    from.value = to.max.substr(0, 8) + "01";
    to.value = to.max;
    applyReport();
}

// Period = the whole previous month
function setReportLastMonth(){
    let today = document.getElementById('reportTo').max;
    let year = parseInt(today.substr(0, 4));
    let month = parseInt(today.substr(5, 2)) - 1;

    if(month == 0){
        month = 12;
        year = year - 1;
    }

    // Day 0 of the next month = last day of this month
    let lastDay = new Date(year, month, 0).getDate();
    let monthText = (month < 10) ? "0" + month : "" + month;

    document.getElementById('reportFrom').value = year + "-" + monthText + "-01";
    document.getElementById('reportTo').value = year + "-" + monthText + "-" + lastDay;
    applyReport();
}

// Drill down into one pond: choose it in the filter and show its species table
function drillDownPond(pondId){
    document.getElementById('reportPond').value = pondId;
    applyReport();
    showReportTab('production');
}

// Demo growth chart of the selected species (Ajax)
function loadGrowth(){
    let speciesId = document.getElementById('growthSpecies').value;

    reportGrowthId++;
    let thisLoad = reportGrowthId;

    sendAjax('controller/loadGrowthController.php', {'species_id': speciesId}, function(responseText){
        if(thisLoad == reportGrowthId){
            document.getElementById('reportGrowth').innerHTML = responseText;
        }
    });
}

// Lines that describe the filters of a report (used in the CSV file and in the print header)
function getReportContextLines(tab){
    if(tab == 'profit'){
        return ["Period: " + lastReportContext.period, "Scope: whole farm (sales are not recorded per pond)"];
    }

    if(tab == 'production' || tab == 'feed'){
        return ["Period: " + lastReportContext.period, "Pond: " + lastReportContext.pond];
    }

    let select = document.getElementById('growthSpecies');
    return ["DEMO DATA - sample average weights, not measured from the ponds", "Species: " + select.options[select.selectedIndex].text];
}

// ----- Print -----

function printReport(){
    document.getElementById('printTitle').textContent = "AquaFarm - " + reportTitles[activeReportTab];
    document.getElementById('printInfo').textContent = getReportContextLines(activeReportTab).join(" | ");

    // The print rules in style.css show only the open tab (no sidebar, filters or buttons)
    window.print();
}

// ----- CSV export (built in the browser) -----

// One CSV field: always in quotes, a quote inside the text is doubled
function csvField(text){
    return '"' + text.split('"').join('""') + '"';
}

// Text of a table cell for the CSV file
function getCellCsvText(cell){
    // Numbers made by the server keep their plain value (like -43000.00)
    if(cell.hasAttribute('data-csv')){
        return cell.getAttribute('data-csv');
    }

    let text = cell.textContent.split('\r').join(' ').split('\n').join(' ').trim();
    let first = text.charAt(0);

    // A text that starts with = + @ (or - and more text) could run as a formula in Excel
    if(first == '=' || first == '+' || first == '@' || (first == '-' && text.length > 1)){
        text = "'" + text;
    }
    return text;
}

// Download the tables of the open tab as a CSV file
function exportReportCsv(){
    let container = document.getElementById(reportContainers[activeReportTab]);
    let tables = container.querySelectorAll('table');

    if(tables.length == 0){
        showReportMessage("There is no table to export in this report. Change the filters and click Apply.", false);
        return;
    }

    let todayText = document.getElementById('reportTo').max;
    let lines = [];

    // Report title and filters
    lines.push(csvField("AquaFarm - " + reportTitles[activeReportTab]));

    let contextLines = getReportContextLines(activeReportTab);
    for(let i = 0; i < contextLines.length; i++){
        lines.push(csvField(contextLines[i]));
    }

    lines.push(csvField("Exported on: " + todayText));
    lines.push("");

    // Every table of the report (cells marked no-csv, like buttons, are left out)
    for(let t = 0; t < tables.length; t++){
        let title = tables[t].getAttribute('data-title');
        if(title != null){
            lines.push(csvField(title));
        }

        let rows = tables[t].querySelectorAll('tr');

        for(let r = 0; r < rows.length; r++){
            let cells = rows[r].children;
            let fields = [];

            for(let c = 0; c < cells.length; c++){
                if(cells[c].classList.contains('no-csv')){
                    continue;
                }
                fields.push(csvField(getCellCsvText(cells[c])));
            }

            lines.push(fields.join(','));
        }

        lines.push("");
    }

    // The first character (BOM) lets Excel read the file as UTF-8
    let csvText = "\uFEFF" + lines.join("\r\n");
    let blob = new Blob([csvText], {type: 'text/csv;charset=utf-8;'});
    let url = URL.createObjectURL(blob);

    let link = document.createElement('a');
    link.href = url;
    link.download = "aquafarm_" + reportFileNames[activeReportTab] + "_" + todayText + ".csv";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setTimeout(function(){
        URL.revokeObjectURL(url);
    }, 1000);

    showReportMessage("CSV file created: " + link.download, true);
}