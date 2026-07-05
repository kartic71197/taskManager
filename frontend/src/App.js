import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import TaskList from './components/TaskList';
import './App.css';

function App() {
  return (
    <Container maxWidth="md" sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>
        Task Manager
      </Typography>
      <TaskList />
    </Container>
  );
}

export default App;
