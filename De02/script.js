$(function() { 

    const tableBody = $('#transaction-table-body');
    const addForm = $('#add-transaction-form');
    const addModalElement = document.getElementById('addTransactionModal');
    const addModal = new bootstrap.Modal(addModalElement);

    function renderTable() {
        tableBody.empty(); 
        transactions.forEach(tx => {
            const row = `
                <tr>
                    <td class="text-center"><input class="form-check-input" type="checkbox"></td>
                    <td>
                        <div class="action-buttons">
                            <button class="btn btn-warning btn-sm" title="Sửa"><i class="bi bi-pencil-fill"></i></button>
                            <button class="btn btn-info btn-sm" title="Xem"><i class="bi bi-eye-fill"></i></button>
                            <button class="btn btn-danger btn-sm" title="Xóa"><i class="bi bi-trash-fill"></i></button>
                        </div>
                    </td>
                    <td>${tx.id}</td>
                    <td>${tx.customer}</td>
                    <td>${tx.employee}</td>
                    <td>${new Intl.NumberFormat('vi-VN').format(tx.amount)}</td>
                    <td>${tx.date}</td>
                </tr>
            `;
            tableBody.append(row); 
        });
    }


    const validator = addForm.validate({
        rules: {
            'customer-name': {
                required: true,
                maxlength: 30
            },
            'employee-name': {
                required: true,
                maxlength: 30
            },
            amount: {
                required: true,
                number: true
            }
        },
        messages: {
            'customer-name': {
                required: 'Tên khách hàng không được bỏ trống.',
                maxlength: 'Tên khách hàng không được quá 30 ký tự.'
            },
            'employee-name': {
                required: 'Tên nhân viên không được bỏ trống.',
                maxlength: 'Tên nhân viên không được quá 30 ký tự.'
            },
            amount: {
                required: 'Vui lòng nhập số tiền.',
                number: 'Vui lòng chỉ nhập số.'
            }
        },

        errorElement: 'div',
        errorClass: 'invalid-feedback',
        errorPlacement: function(error, element) {
            error.insertAfter(element);
        },
        highlight: function(element) {
            $(element).addClass('is-invalid').removeClass('is-valid');
        },
        unhighlight: function(element) {
            $(element).removeClass('is-invalid').addClass('is-valid');
        },

        submitHandler: function(form) {
            const customerInput = $('#customer-name').val().trim();
            const employeeInput = $('#employee-name').val().trim();
            const amountInput = $('#amount').val();

            const now = new Date();
            const formattedDate = `${now.getDate()} Tháng ${now.getMonth() + 1} ${now.getFullYear()} ${now.getHours()}:${now.getMinutes()}`;

            const newTransaction = {
                id: Date.now(),
                customer: customerInput,
                employee: employeeInput,
                amount: parseFloat(amountInput),
                date: formattedDate
            };

            transactions.unshift(newTransaction);

            renderTable();
            form.reset();
            addModal.hide();
        }
    });


    $(addModalElement).on('hidden.bs.modal', function() {
        addForm[0].reset();
        validator.resetForm();
        $('.form-control').removeClass('is-valid is-invalid');
    });

    renderTable();
});