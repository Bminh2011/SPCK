const products = [
  {id:1, name:"Trà Sữa Trân Châu Đường Đen", price:35000, cat:"trasua", img:"https://www.bing.com/th/id/OIP.V1x45a263htiSm8-e2geyAHaEo?w=208&h=152&c=8&rs=1&qlt=90&o=6&dpr=1.3&pid=ImgAns&rm=2"},
  {id:2, name:"Trà Sữa Matcha", price:40000, cat:"trasua", img:"https://th.bing.com/th/id/OIP.l9EGSd4bdpokCk7EN7y3GAHaHa?w=196&h=210&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"},
  {id:3, name:"Cà Phê Sữa Đá", price:25000, cat:"cafe", img:"https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=500"},
  {id:4, name:"Cà Phê Muối", price:30000, cat:"cafe", img:"https://www.bing.com/th/id/OIP.3JZMlEVSbesDY1OihjxYeQHaE8?w=237&h=152&c=8&rs=1&qlt=90&o=6&dpr=1.3&pid=ImgAns&rm=2"},
  {id:5, name:"Trà Chanh", price:20000, cat:"tra", img:"https://th.bing.com/th/id/OIP.OVDQMujSy2s5MhtJaQpfbQHaE8?w=253&h=210&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3https://th.bing.com/th/id/OIP.OVDQMujSy2s5MhtJaQpfbQHaE8?w=253&h=210&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"},
  {id:6, name:"Trà Đào", price:25000, cat:"tra", img:"https://th.bing.com/th/id/OIP.fCjhXQEB4EdNk7EBQRKY1AHaHa?w=183&h=210&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"},];

let currentCat = 'all';
let cart = JSON.parse(localStorage.getItem('myCart') || '[]');

if(!localStorage.getItem('users')){
  localStorage.setItem('users', JSON.stringify([{name:"Admin", user:"admin", pass:"123456"}]));
}

function showTab(type){
  document.getElementById('formLogin').classList.toggle('hidden', type!=='login');
  document.getElementById('formRegister').classList.toggle('hidden', type!=='register');
  document.getElementById('tabLogin').classList.toggle('active', type==='login');
  document.getElementById('tabRegister').classList.toggle('active', type==='register');
  document.getElementById('authMsg').innerText="";
}

function doRegister(){
  const name = document.getElementById('regName').value.trim();
  const user = document.getElementById('regUser').value.trim();
  const pass = document.getElementById('regPass').value;
  const pass2 = document.getElementById('regPass2').value;
  const msg = document.getElementById('authMsg');
  if(!name||!user||!pass) return msg.innerText=" Vui lòng nhập đủ thông tin!", msg.style.color="red";
  if(pass.length<6) return msg.innerText=" Mật khẩu phải từ 6 ký tự!", msg.style.color="red";
  if(pass!==pass2) return msg.innerText=" Mật khẩu nhập lại không khớp!", msg.style.color="red";
  let users = JSON.parse(localStorage.getItem('users'));
  if(users.find(u=>u.user===user)) return msg.innerText="Tên đăng nhập đã tồn tại!", msg.style.color="red";
  users.push({name, user, pass});
  localStorage.setItem('users', JSON.stringify(users));
  msg.innerText="✅ Đăng ký thành công! Hãy đăng nhập.";
  msg.style.color="green";
  showTab('login');
}

function doLogin(){
  const user = document.getElementById('loginUser').value.trim();
  const pass = document.getElementById('loginPass').value;
  const msg = document.getElementById('authMsg');
  let users = JSON.parse(localStorage.getItem('users'));
  let found = users.find(u=>u.user===user && u.pass===pass);
  if(!found) return msg.innerText=" Sai tên đăng nhập hoặc mật khẩu!", msg.style.color="red";
  localStorage.setItem('currentUser', JSON.stringify(found));
  enterSite(found);
}

function enterSite(user){
  document.getElementById('authScreen').classList.add('hidden');
  document.getElementById('mainScreen').classList.remove('hidden');
  document.getElementById('userName').innerText = user.name;
  renderProducts();
  updateCart();
}

function doLogout(){
  localStorage.removeItem('currentUser');
  location.reload();
}

const saved = localStorage.getItem('currentUser');
if(saved) enterSite(JSON.parse(saved));

function filterCat(cat){
  currentCat=cat;
  renderProducts();
}

function renderProducts(){
  const kw = document.getElementById('searchInput').value.toLowerCase();
  const list = products.filter(p => (currentCat==='all'||p.cat===currentCat) && p.name.toLowerCase().includes(kw));
  document.getElementById('productList').innerHTML = list.map(p=>`
    <div class="col-md-4">
      <div class="product">
        <img src="${p.img}">
        <div class="product-body">
          <h6>${p.name}</h6>
          <div class="d-flex justify-content-between align-items-center">
            <span class="price">${p.price.toLocaleString()}đ</span>
            <button class="btn btn-warning btn-sm fw-bold" onclick="addToCart(${p.id})">+ Thêm</button>
          </div>
        </div>
      </div>
    </div>`).join('') || '<p class="text-center">Không tìm thấy sản phẩm</p>';
}

function addToCart(id){
  let old = cart.find(c=>c.id===id);
  if(old){
    old.qty = old.qty + 1;
  }else{
    let p = products.find(p=>p.id===id);
    cart.push({id:p.id, name:p.name, price:p.price, qty:1});
  }
  localStorage.setItem('myCart', JSON.stringify(cart));
  updateCart();
  alert("Đã thêm vào giỏ hàng!");
}

function updateCart(){
  let count = 0;
  cart.forEach(c=> count = count + c.qty);
  document.getElementById('cartCount').innerText = count;
}

function showCart(){
  document.getElementById('cartBox').classList.toggle('hidden');
  let total = 0;
  let html = "";
  cart.forEach((c,i)=>{
    total = total + c.price * c.qty;
    html = html + `<div>${i+1}. ${c.name} x ${c.qty} - ${(c.price*c.qty).toLocaleString()}đ <button class="btn btn-sm btn-danger" onclick="removeItem(${c.id})">Xóa</button></div>`;
  });
  document.getElementById('cartItems').innerHTML = html || 'Chưa có gì';
  document.getElementById('totalPrice').innerText = total.toLocaleString() + "đ";
  if(total >= 100000){
    document.getElementById('shipNote').innerText = "🎉 Đơn của bạn được Free ship!";
  }else if(total > 0){
    document.getElementById('shipNote').innerText = "Mua thêm " + (100000-total).toLocaleString() + "đ nữa để được Free ship";
  }else{
    document.getElementById('shipNote').innerText = "";
  }
}

function removeItem(id){
  cart = cart.filter(c=>c.id!==id);
  localStorage.setItem('myCart', JSON.stringify(cart));
  updateCart();
  showCart();
  document.getElementById('cartBox').classList.remove('hidden');
}

function clearCart(){
  cart = [];
  localStorage.setItem('myCart', JSON.stringify(cart));
  updateCart();
  showCart();
  document.getElementById('cartBox').classList.remove('hidden');
}

function checkout(){
  if(cart.length===0) return alert("Giỏ hàng trống!");
  let ok = confirm("Bạn chắc chắn muốn đặt " + cart.length + " món này không?");
  if(!ok) return;
  alert("Đặt hàng thành công! Cảm ơn bạn đã ủng hộ Chill Tea ");
  cart=[];
  localStorage.setItem('myCart', JSON.stringify(cart));
  updateCart();
  showCart();
  document.getElementById('cartBox').classList.remove('hidden');
}