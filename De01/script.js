$(document).ready(function(){
	$('[data-toggle="tooltip"]').tooltip();
	function renderTable() {
		const tableBody = $('#employee-table-body');
		tableBody.empty(); 

		employeesData.forEach(employee => {
			const row = `
				<tr>
					<td>
						<span class="custom-checkbox">
							<input type="checkbox" id="checkbox${employee.id}" name="options[]" value="${employee.id}">
							<label for="checkbox${employee.id}"></label>
						</span>
					</td>
					<td>${employee.name}</td>
					<td>${employee.email}</td>
					<td>${employee.address}</td>
					<td>${employee.phone}</td>
					<td>
						<a href="#editEmployeeModal" class="edit" data-toggle="modal"><i class="material-icons" data-toggle="tooltip" title="Edit"></i></a>
						<a href="#deleteEmployeeModal" class="delete" data-toggle="modal"><i class="material-icons" data-toggle="tooltip" title="Delete"></i></a>
					</td>
				</tr>
			`;
			tableBody.append(row);
		});
	}

	$.validator.addMethod("startsWithZero", function(value, element) {
		return this.optional(element) || value.startsWith('0');
	}, "Số điện thoại phải bắt đầu bằng ký tự 0.");

	const validator = $('#add-employee-form').validate({
		rules: {
			name: {
				required: true
			},
			email: {
				required: true,
				email: true
			},
			address: {
				required: true
			},
			phone: {
				required: true,
				digits: true,
				minlength: 10,
				maxlength: 10,
				startsWithZero: true
			}
		},
		messages: {
			name: "Vui lòng nhập họ và tên.",
			email: {
				required: "Vui lòng nhập email.",
				email: "Vui lòng nhập một địa chỉ email hợp lệ."
			},
			address: "Vui lòng nhập địa chỉ.",
			phone: {
				required: "Vui lòng nhập số điện thoại.",
				digits: "Vui lòng chỉ nhập số.",
				minlength: "Số điện thoại phải có đúng 10 ký tự.",
				maxlength: "Số điện thoại phải có đúng 10 ký tự."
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
		errorPlacement: function(error, element) {
			if (element.parent('.input-group').length) {
				error.insertAfter(element.parent());
			} else {
				error.insertAfter(element);
			}
		},
		submitHandler: function(form) {
			const name = $('#add-name').val().trim();
			const email = $('#add-email').val().trim();
			const address = $('#add-address').val().trim();
			const phone = $('#add-phone').val().trim();

			const newEmployee = {
				id: Date.now(), 
				name: name,
				email: email,
				address: address,
				phone: phone
			};
			
			employeesData.push(newEmployee);
			
			renderTable();

			$('#addEmployeeModal').modal('hide');
		}
	});


	$('#addEmployeeModal').on('hidden.bs.modal', function () {
		validator.resetForm(); 
		$('#add-employee-form').trigger('reset');
		$('#add-employee-form .form-control').removeClass('is-invalid'); 
	});


	$("#selectAll").click(function(){
		$('table tbody input[type="checkbox"]').prop('checked', this.checked);
	});


	$('table tbody').on('click', 'input[type="checkbox"]', function(){
		if(!this.checked){
			$("#selectAll").prop("checked", false);
		}
	});

	renderTable();
});