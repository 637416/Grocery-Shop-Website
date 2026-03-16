# Testing Guide

## Manual Testing

### Test Credentials

**Admin Account**
- Email: admin@example.com
- Password: admin123

**User Account**
- Email: user@example.com
- Password: user123

*Note: These are created when you run `node seed.js`*

### User Flow Testing

#### 1. Authentication
- [ ] Register new account
- [ ] Login with valid credentials
- [ ] Login with invalid credentials (should fail)
- [ ] Logout
- [ ] Token persists on page refresh
- [ ] Access protected routes without token (should redirect to login)

#### 2. Product Browsing
- [ ] View all products on home page
- [ ] View products in Products page
- [ ] Search products by name
- [ ] Filter by category
- [ ] Filter by price range
- [ ] Sort products (price, rating)
- [ ] Pagination works correctly
- [ ] View product details
- [ ] Image loads correctly

#### 3. Cart Management
- [ ] Add product to cart
- [ ] Quantity increases when adding same product
- [ ] View cart items
- [ ] Change quantity in cart
- [ ] Remove item from cart
- [ ] Clear entire cart
- [ ] Cart total calculates correctly
- [ ] Cart persists on page refresh

#### 4. Checkout & Orders
- [ ] Fill checkout form
- [ ] Form validation (required fields)
- [ ] Create order successfully
- [ ] Order appears in user's order history
- [ ] Order status displays correctly
- [ ] Order details page shows all information

#### 5. User Profile
- [ ] View profile information
- [ ] Edit profile (name, phone)
- [ ] Change password
- [ ] Add new address
- [ ] Remove address
- [ ] View order history
- [ ] Order details from profile

#### 6. Reviews & Ratings
- [ ] View product reviews
- [ ] Add new review
- [ ] Review appears after submission
- [ ] Rating displays correctly
- [ ] Multiple reviews show average rating

#### 7. Wishlist
- [ ] Add product to wishlist
- [ ] View wishlist
- [ ] Remove from wishlist
- [ ] Wishlist persists on refresh
- [ ] Add from wishlist to cart

#### 8. Admin Features
- [ ] Login as admin
- [ ] Admin dashboard displays stats
- [ ] View products management
- [ ] Add new product
- [ ] Edit product
- [ ] Delete product
- [ ] View order management
- [ ] Update order status
- [ ] See updated status immediately

### Responsive Design Testing

Test on various screen sizes:
- [ ] Mobile (375px)
- [ ] Tablet (768px)
- [ ] Desktop (1024px+)

Test elements:
- [ ] Navigation menu responsive
- [ ] Products grid responsive
- [ ] Forms readability
- [ ] Images scale correctly
- [ ] Touch interactions work

### Browser Testing

Test on:
- [ ] Chrome (latest)
- [ ] Firefox (latest)
- [ ] Safari
- [ ] Edge

## Automated Testing (Optional)

### Setup Jest for Backend

```bash
cd backend
npm install --save-dev jest supertest
```

Create `backend/__tests__/auth.test.js`:

```javascript
const request = require('supertest');
const app = require('../src/server');

describe('Auth API', () => {
  it('should register user', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send({
        name: 'Test User',
        email: 'test@example.com',
        password: 'password123',
        phone: '1234567890'
      });
    
    expect(res.statusCode).toBe(201);
    expect(res.body).toHaveProperty('token');
  });

  it('should login user', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({
        email: 'admin@example.com',
        password: 'admin123'
      });
    
    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty('token');
  });
});
```

### Setup Jest for Frontend

```bash
cd frontend
npm install --save-dev @testing-library/react @testing-library/jest-dom
```

Create `frontend/src/__tests__/ProductCard.test.js`:

```javascript
import { render, screen } from '@testing-library/react';
import ProductCard from '../components/ProductCard';

describe('ProductCard Component', () => {
  const product = {
    _id: '123',
    name: 'Test Product',
    price: 100,
    image: 'test.jpg'
  };

  it('renders product information', () => {
    render(<ProductCard product={product} />);
    expect(screen.getByText('Test Product')).toBeInTheDocument();
  });
});
```

## Performance Testing

### Metrics to Monitor

**Frontend**
- [ ] Page load time < 3 seconds
- [ ] First Contentful Paint (FCP) < 1.5s
- [ ] Largest Contentful Paint (LCP) < 2.5s
- [ ] Cumulative Layout Shift (CLS) < 0.1

**Backend**
- [ ] API response time < 200ms
- [ ] Database query time < 100ms
- [ ] Concurrent users: 100+

### Load Testing

Using Apache Bench:

```bash
# Test homepage
ab -n 1000 -c 10 http://localhost:5000/api/products

# Test with headers
ab -n 1000 -c 10 -H "Authorization: Bearer YOUR_TOKEN" http://localhost:5000/api/orders
```

## Edge Cases

### Test These Scenarios

- [ ] User with no orders
- [ ] Empty search results
- [ ] Out of stock product
- [ ] Very long product description
- [ ] Special characters in product name
- [ ] Large file upload (image)
- [ ] Concurrent cart updates
- [ ] Duplicate order creation
- [ ] Session timeout
- [ ] Network error handling

## Security Testing

### SQL/NoSQL Injection
- [ ] Test search with `'; DROP TABLE --`
- [ ] Test with SQL-like strings

### XSS Testing
- [ ] Test form with `<script>alert('xss')</script>`
- [ ] Review/comment fields

### CSRF Testing
- [ ] State changes use POST/PUT/DELETE
- [ ] Verify CORS settings

### Authentication Testing
- [ ] Tamper with JWT token
- [ ] Delete token from localStorage
- [ ] Expired token handling

## Bug Report Template

```
## Bug Title

### Description
Brief description of the bug

### Steps to Reproduce
1. Step 1
2. Step 2
3. Step 3

### Expected Behavior
What should happen

### Actual Behavior
What actually happens

### Environment
- OS: Windows/Mac/Linux
- Browser: Chrome/Firefox/Safari
- Screen size: Mobile/Tablet/Desktop

### Screenshots
[If applicable]

### Additional Context
Any other relevant information
```

## Continuous Integration (Optional)

### GitHub Actions Example

Create `.github/workflows/test.yml`:

```yaml
name: Tests

on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v2
      
      - name: Setup Node.js
        uses: actions/setup-node@v2
        with:
          node-version: '18'
      
      - name: Install and test backend
        run: |
          cd backend
          npm install
          npm test
      
      - name: Install and test frontend
        run: |
          cd frontend
          npm install
          npm test
```

## Checklist Before Release

- [ ] All manual tests passed
- [ ] No console errors
- [ ] No unhandled promise rejections
- [ ] Performance meets targets
- [ ] Security checks passed
- [ ] Cross-browser testing done
- [ ] Mobile responsive verified
- [ ] Documentation updated
- [ ] Environment variables documented
- [ ] Deployment tested on staging

## Resources

- Jest: https://jestjs.io/
- React Testing Library: https://testing-library.com/react
- Cypress: https://cypress.io (for E2E testing)
- Postman: https://postman.com (for API testing)
