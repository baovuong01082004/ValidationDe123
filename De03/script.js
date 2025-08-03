
$(function() {
    const tableBody = $('#employee-table-body');
    const addForm = $('#add-employee-form');
    const addModal = new bootstrap.Modal(document.getElementById('addEmployeeModal'));

    function renderTable() {
        tableBody.empty(); 
        employees.forEach((employee, index) => {
            const statusIcon = employee.hoatDong 
                ? '<i class="bi bi-check-circle-fill status-active"></i>'
                : '<i class="bi bi-x-circle-fill status-inactive"></i>';
            
            const row = `
                <tr class="text-center">
                    <td><input class="form-check-input" type="checkbox"></td>
                    <td>
                        <div class="action-buttons">
                            <button class="btn btn-sm btn-warning" title="Sửa"><i class="bi bi-pencil-fill"></i></button>
                            <button class="btn btn-sm btn-info" title="Xem"><i class="bi bi-eye-fill"></i></button>
                            <button class="btn btn-sm btn-danger" title="Xóa"><i class="bi bi-trash-fill"></i></button>
                        </div>
                    </td>
                    <td>${index + 1}</td>
                    <td>${employee.ten}</td>
                    <td>${employee.hoDem}</td>
                    <td class="text-start">${employee.diaChi}</td>
                    <td>${statusIcon}</td>
                </tr>
            `;
            tableBody.append(row);
        });
        updatePaginationInfo();
    }
    

    function updatePaginationInfo() {
        $('#pagination-info').text(`Kết quả 1 - ${employees.length} trên ${employees.length}`);
    }

    const validator = addForm.validate({
        rules: {
            ten: {
                required: true,
                maxlength: 15
            },
            hoDem: {
                required: true,
                maxlength: 20
            },
            diaChi: {
                required: true,
                maxlength: 50
            }
        },
        messages: {
            ten: {
                required: "Tên không được bỏ trống.",
                maxlength: "Tên không được vượt quá 15 ký tự."
            },
            hoDem: {
                required: "Họ đệm không được bỏ trống.",
                maxlength: "Họ đệm không được vượt quá 20 ký tự."
            },
            diaChi: {
                required: "Địa chỉ không được bỏ trống.",
                maxlength: "Địa chỉ không được vượt quá 50 ký tự."
            }
        },
        errorElement: 'div',
        errorClass: 'invalid-feedback',
        highlight: function(element) {
            $(element).addClass('is-invalid');
        },
        unhighlight: function(element) {
            $(element).removeClass('is-invalid');
        },
        submitHandler: function(form) {
            const newEmployee = {
                id: Date.now(), 
                ten: $('#ten').val().trim(),
                hoDem: $('#hoDem').val().trim(),
                diaChi: $('#diaChi').val().trim(),
                hoatDong: true 
            };

            employees.unshift(newEmployee);
            renderTable();
            addModal.hide();
        }
    });

    $('#addEmployeeModal').on('hidden.bs.modal', function () {
        validator.resetForm(); 
        addForm.trigger('reset'); 
        $('.form-control').removeClass('is-invalid'); 
    });

    renderTable();
});