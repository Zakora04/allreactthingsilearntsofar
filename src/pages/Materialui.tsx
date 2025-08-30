// import React from "react";
// import {
//   Container,
//   TextField,
//   Button,
//   Typography,
//   Box,
// } from "@mui/material";

// const SimpleForm = () => {
//   const [name, setName] = React.useState("");

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();
//     alert(Hello, ${name});
//   };

//   return (
//     <Container maxWidth="sm">
//       <Box
//         display="flex"
//         flexDirection="column"
//         gap={2}
//         mt={5}
//         component="form"
//         onSubmit={handleSubmit}
//       >
//         <Typography variant="h4" textAlign="center">
//           Welcome Form
//         </Typography>

//         <TextField
//           label="Enter your name"
//           variant="outlined"
//           fullWidth
//           value={name}
//           onChange={(e) => setName(e.target.value)}
//         />

//         <Button type="submit" variant="contained" color="primary">
//           Submit
//         </Button>
//       </Box>
//     </Container>
//   );
// };

// export default SimpleForm;