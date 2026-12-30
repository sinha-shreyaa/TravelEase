import { Link } from 'react-router-dom';
import EmptyState from '../components/EmptyState';
export default function NotFound() {
  return <section className="section"><EmptyState title="Page not found" text="That address doesn’t lead anywhere."><Link className="btn" to="/">Go home</Link></EmptyState></section>;
}
