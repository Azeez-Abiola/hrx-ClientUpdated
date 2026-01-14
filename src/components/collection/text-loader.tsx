import { Box } from "@chakra-ui/react";
import React, { useEffect, useState } from "react";
import ReactMarkdown from "react-markdown";

type Loader = {
    filePath: string;
};

export const TextLoader: React.FC<Loader> = ({ filePath }) => {
    const [markdown, setMarkdown] = useState(" ");

    useEffect(() => {
        fetch(filePath)
            .then((response) => response.text())
            .then((md) => setMarkdown(md));
    }, [filePath]);

    return (
        <Box whiteSpace='pre-line'>
            <ReactMarkdown
                components={{
                    h3: ({ node, ...props }) => (
                        <h3 style={{ fontSize: "18px", fontWeight: 500, color: "#101828" }} {...props} />
                    ),
                    p: ({ node, ...props }) => <p style={{ color: "#475467" }} {...props} />,
                    a: ({ node, ...props }) => (
                        <a className=" hover:border-b hover:border-blue-700" rel="noopener noreferrer" style={{ color: "blue" }} {...props} />
                    ),
                }}
            >
                {markdown}
            </ReactMarkdown>
        </Box>
    );
};