$(document).ready(function () {

    // =====================================
    // 1. SELECT HTML ELEMENTS
    // =====================================

    const loadButton = $("#load-employees");
    const employeeTable = $("#employee-data");
    const statusMessage = $("#status-message");
    const recordCount = $("#record-count");


    // =====================================
    // 2. LOAD EMPLOYEES BUTTON
    // =====================================

    loadButton.on("click", function (event) {

        // Prevent any default page action
        event.preventDefault();

        // Disable button while request is running
        loadButton.prop("disabled", true);

        // Show loading message
        statusMessage
            .removeClass("success error")
            .addClass("loading")
            .text("Loading employee records, please wait...");

        // Show loading row
        employeeTable.empty();

        const loadingRow = $("<tr>");

        $("<td>")
            .attr("colspan", 4)
            .addClass("empty-message")
            .text("Fetching employee data...")
            .appendTo(loadingRow);

        employeeTable.append(loadingRow);


        // =====================================
        // 3. AJAX REQUEST
        // =====================================

        $.ajax({

            // Local JSON file
            url: "employees.json",

            // Request type
            type: "GET",

            // Expected response format
            dataType: "json",

            // Send a fresh request
            cache: false,


            // =====================================
            // 4. SUCCESS RESPONSE
            // =====================================

            success: function (employees) {

                // Check received JSON data
                if (!Array.isArray(employees)) {

                    statusMessage
                        .removeClass("loading success")
                        .addClass("error")
                        .text("Invalid employee data received.");

                    employeeTable.empty();

                    recordCount.text("Total Employees: 0");

                    return;
                }

                // Clear previous table rows
                employeeTable.empty();

                // Check if employee list is empty
                if (employees.length === 0) {

                    const emptyRow = $("<tr>");

                    $("<td>")
                        .attr("colspan", 4)
                        .addClass("empty-message")
                        .text("No employee records found.")
                        .appendTo(emptyRow);

                    employeeTable.append(emptyRow);

                }


                // Display employees using jQuery
                employees.forEach(function (employee) {

                    const row = $("<tr>");

                    const salary = Number(employee.salary);

                    // Employee ID
                    $("<td>")
                        .text(employee.id)
                        .appendTo(row);

                    // Employee Name
                    $("<td>")
                        .text(employee.name)
                        .appendTo(row);

                    // Department
                    $("<td>")
                        .text(employee.department)
                        .appendTo(row);

                    // Salary in Pakistani Rupees
                    const salaryText = Number.isFinite(salary)
                        ? "Rs. " + salary.toLocaleString("en-PK")
                        : "N/A";

                    $("<td>")
                        .addClass("salary")
                        .text(salaryText)
                        .appendTo(row);

                    // Add row to employee table
                    employeeTable.append(row);

                });


                // Update total employee count
                recordCount.text(
                    "Total Employees: " + employees.length
                );


                // Display success message
                statusMessage
                    .removeClass("loading error")
                    .addClass("success")
                    .text(
                        "Success! " + employees.length +
                        " employee records loaded successfully."
                    );

                // Confirm data in browser console
                console.log("Employee Data:", employees);

            },


            // =====================================
            // 5. ERROR HANDLING
            // =====================================

            error: function (xhr, status, error) {

                // Remove previous table content
                employeeTable.empty();

                const errorRow = $("<tr>");

                $("<td>")
                    .attr("colspan", 4)
                    .addClass("empty-message")
                    .text("Unable to load employee records.")
                    .appendTo(errorRow);

                employeeTable.append(errorRow);

                // Reset employee count
                recordCount.text("Total Employees: 0");

                // Display error message
                statusMessage
                    .removeClass("loading success")
                    .addClass("error")
                    .text(
                        "Error loading data! Make sure employees.json " +
                        "exists in the same folder and that you are " +
                        "running the webpage using Live Server."
                    );

                // Display error details in console
                console.error("AJAX Error:", status, error);

            },


            // =====================================
            // 6. COMPLETE REQUEST
            // =====================================

            complete: function () {

                // Enable button again
                loadButton.prop("disabled", false);

            }

        });

    });

});