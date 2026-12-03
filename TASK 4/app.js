$(document).ready(function () {

    // =====================================
    // 1. SELECT HTML ELEMENTS
    // =====================================

    const findButton = $("#find-highest");

    const statusMessage = $("#status-message");

    const employeeTable = $("#employee-data");

    const resultCard = $("#result-card");


    // =====================================
    // 2. FIND HIGHEST-PAID EMPLOYEE BUTTON
    // =====================================

    findButton.on("click", function (event) {

        // Prevent default page action
        event.preventDefault();

        // Disable button during AJAX request
        findButton.prop("disabled", true);

        // Hide previous result
        resultCard.prop("hidden", true);

        // Display loading message
        statusMessage
            .removeClass("success error")
            .addClass("loading")
            .text("Analyzing employee salaries, please wait...");


        // Clear previous employee records
        employeeTable.empty();


        // =====================================
        // 3. AJAX REQUEST
        // =====================================

        $.ajax({

            // Local JSON file
            url: "employees.json",

            // Request method
            type: "GET",

            // Expected data format
            dataType: "json",

            cache: false,


            // =====================================
            // 4. SUCCESS RESPONSE
            // =====================================

            success: function (employees) {

                // Validate received data
                if (!Array.isArray(employees) || employees.length === 0) {

                    statusMessage
                        .removeClass("loading success")
                        .addClass("error")
                        .text("No employee records were found.");

                    return;
                }

                // Check employee records
                const validEmployees = employees.filter(function (employee) {

                    return employee &&
                        employee.id &&
                        employee.name &&
                        employee.department &&
                        Number.isFinite(Number(employee.salary));

                });

                if (validEmployees.length === 0) {

                    statusMessage
                        .removeClass("loading success")
                        .addClass("error")
                        .text("Employee records contain invalid salary data.");

                    return;
                }


                // =====================================
                // 5. FIND THE HIGHEST SALARY
                // =====================================

                const highestSalary = Math.max(
                    ...validEmployees.map(function (employee) {

                        return Number(employee.salary);

                    })
                );


                // Find the highest-paid employee
                const highestPaid = validEmployees.find(function (employee) {

                    return Number(employee.salary) === highestSalary;

                });


                // =====================================
                // 6. DISPLAY HIGHEST-PAID EMPLOYEE
                // =====================================

                $("#employee-name").text(highestPaid.name);

                $("#employee-id").text(highestPaid.id);

                $("#employee-department").text(
                    highestPaid.department
                );

                $("#employee-salary").text(
                    "Rs. " + highestSalary.toLocaleString("en-PK")
                );


                // Show result card
                resultCard.prop("hidden", false);


                // =====================================
                // 7. DISPLAY ALL EMPLOYEES IN TABLE
                // =====================================

                employeeTable.empty();

                validEmployees.forEach(function (employee) {

                    const salary = Number(employee.salary);

                    const row = $("<tr>");

                    // Highlight highest-paid employee
                    if (salary === highestSalary) {

                        row.addClass("highest-row");

                    }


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


                    // Salary
                    $("<td>")
                        .addClass("salary")
                        .text(
                            "Rs. " + salary.toLocaleString("en-PK")
                        )
                        .appendTo(row);


                    // Employee Status
                    const statusCell = $("<td>");

                    if (salary === highestSalary) {

                        $("<span>")
                            .addClass("highest-badge")
                            .text("Highest Paid")
                            .appendTo(statusCell);

                    } else {

                        statusCell.text("Regular");

                    }

                    row.append(statusCell);

                    // Add row to table
                    employeeTable.append(row);

                });


                // =====================================
                // 8. DISPLAY SUCCESS MESSAGE
                // =====================================

                statusMessage
                    .removeClass("loading error")
                    .addClass("success")
                    .text(
                        "Analysis completed successfully! " +
                        highestPaid.name +
                        " is the highest-paid employee."
                    );


                // Display employee data in console
                console.log("Employee Records:", validEmployees);

                console.log(
                    "Highest-Paid Employee:",
                    highestPaid
                );

            },


            // =====================================
            // 9. ERROR HANDLING
            // =====================================

            error: function (xhr, status, error) {

                // Hide previous result
                resultCard.prop("hidden", true);

                // Clear employee table
                employeeTable.empty();

                // Display error message
                statusMessage
                    .removeClass("loading success")
                    .addClass("error")
                    .text(
                        "Error! Unable to retrieve employee data. " +
                        "Please check employees.json and run the " +
                        "webpage using Live Server."
                    );

                console.error("AJAX Error:", status, error);

            },


            // =====================================
            // 10. COMPLETE REQUEST
            // =====================================

            complete: function () {

                // Enable button again
                findButton.prop("disabled", false);

            }

        });

    });

});