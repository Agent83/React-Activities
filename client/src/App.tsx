import { List, ListItem, Typography } from "@mui/material";
import { useEffect, useState } from "react"
import axios from "axios"

function App() {
  const [activities, setActivities] = useState<Activity[]>([]);

  useEffect(() =>  {
    axios.get<Activity[]>('https://localhost:5001/api/activities')
    .then(response => setActivities(response.data))

    return () => {}
  }, []);

  return (
    <>
      <Typography variant='h2'>ReActivities</Typography>
      <List>
        {activities.map((activity) => (
          <ListItem key={activity.id}>{activity.title}</ListItem>
        ))}
      </List>
    </>
  )
}

export default App
