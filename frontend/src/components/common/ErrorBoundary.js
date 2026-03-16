import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { FaExclamationTriangle, FaHome } from 'react-icons/fa';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    this.setState({
      error: error,
      errorInfo: errorInfo
    });
  }

  render() {
    if (this.state.hasError) {
      return (
        <Container className="py-5">
          <Row className="justify-content-center">
            <Col md={8} lg={6} className="text-center">
              <div className="error-boundary-container">
                <FaExclamationTriangle 
                  size={80} 
                  color="var(--color-accent)" 
                  className="mb-4"
                />
                <h2 className="mb-3" style={{ color: 'var(--text-primary)' }}>
                  Oops! Something went wrong
                </h2>
                <p className="mb-4" style={{ color: 'var(--text-secondary)' }}>
                  We're sorry for the inconvenience. Please try refreshing the page or go back to the homepage.
                </p>
                <div className="d-flex gap-3 justify-content-center">
                  <Button 
                    variant="primary" 
                    onClick={() => window.location.reload()}
                    className="btn-modern"
                  >
                    Refresh Page
                  </Button>
                  <Button 
                    variant="outline-primary" 
                    onClick={() => window.location.href = '/'}
                    className="btn-modern"
                  >
                    <FaHome className="me-2" />
                    Go Home
                  </Button>
                </div>
                {process.env.NODE_ENV === 'development' && (
                  <details className="mt-4 text-start">
                    <summary style={{ color: 'var(--text-muted)', cursor: 'pointer' }}>
                      Error Details (Development Only)
                    </summary>
                    <pre className="mt-2 p-3 bg-light rounded" style={{ fontSize: '0.8rem' }}>
                      {this.state.error && this.state.error.toString()}
                      <br />
                      {this.state.errorInfo.componentStack}
                    </pre>
                  </details>
                )}
              </div>
            </Col>
          </Row>
        </Container>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;