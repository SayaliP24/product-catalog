$(document).ready(function() {
  let cartCount = 0;

  $.getJSON('products.json', function(data) {
    let productHTML = '';
    $.each(data, function(index, product) {
      productHTML += `
        <div class="col-md-4 col-sm-6 product-card" data-name="${product.name.toLowerCase()}">
          <div class="card shadow-sm h-100">
            <img src="${product.image}" class="card-img-top product-image" 
                 alt="${product.name}" 
                 data-bs-toggle="modal" data-bs-target="#productModal"
                 data-name="${product.name}" data-price="${product.price}" data-description="${product.description}">
            <div class="card-body text-center">
              <h5 class="card-title">${product.name}</h5>
              <p class="card-text fw-bold text-primary">${product.price}</p>
              <button class="btn btn-add me-2 add-to-cart">Add to Cart</button>
              <button class="btn btn-remove remove-product">Remove</button>
            </div>
          </div>
        </div>
      `;
    });
    $('#product-grid').html(productHTML);
  });

  $(document).on('click', '.add-to-cart', function() {
    cartCount++;
    $('#cart-count').text(cartCount);
  });

  $(document).on('click', '.remove-product', function() {
    $(this).closest('.product-card').fadeOut(500, function() {
      $(this).remove();
    });
  });


  $('#search-bar').on('keyup', function() {
    let value = $(this).val().toLowerCase();
    $('.product-card').filter(function() {
      $(this).toggle($(this).attr('data-name').indexOf(value) > -1);
    });
  });

  $(document).on('click', '.product-image', function() {
    $('#modal-title').text($(this).data('name'));
    $('#modal-price').text($(this).data('price'));
    $('#modal-description').text($(this).data('description'));
    $('#modal-image').attr('src', $(this).attr('src'));
  });
});
