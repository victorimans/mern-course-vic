import { Box, Container, Heading, VStack } from "@chakra-ui/react";
import { Input } from "@chakra-ui/react";
import { Button } from "@chakra-ui/react";
import { useColorModeValue } from "@chakra-ui/react";
import { useState } from "react";

const CreatePage = () => {
    const [newProduct, setNewProduct] = useState({
        name: "",
        price: "",
        image: ""
    });

    const handleCreateProduct = () => {
       console.log("Creating product:", newProduct);
    }

    return (
        <Container maxW={"container.sm"}>
            <VStack
                spacing={8}
            >
                <Heading as={"h1"} size={"2xl"} textAlign={"center"} mb={8}>
                    Create New Product
                </Heading>
                <Box w={"full"} bg={useColorModeValue("white", "gray.800")} p={6} rounded={"lg"} shadow={"md"}>
                    <Input placeholder="Product Name"
                    name = "name"
                    value={newProduct.name}
                    onChange={(e) => setNewProduct({...newProduct, name: e.target.value})} />

                    <Input placeholder="Product Price"
                    name = "price"
                    type = "number"
                    value={newProduct.price}
                    onChange={(e) => setNewProduct({...newProduct, price: e.target.value})} />


                    <Input placeholder="Image URL"
                    name = "image"
                    value={newProduct.image}
                    onChange={(e) => setNewProduct({...newProduct, image: e.target.value})} />

                    <Button colorScheme={"blue"} mt={4} w={"full"} onClick = {handleCreateProduct}>
                        Create Product
                    </Button>

                </Box>
            </VStack>
        </Container>
    )
};
export default CreatePage;