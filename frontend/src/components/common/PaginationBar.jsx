import {
    Box,
    Stack,
    Typography,
    Pagination,
    PaginationItem,
    Select,
    MenuItem,
} from "@mui/material";
import {
    KeyboardArrowLeft,
    KeyboardArrowRight,
} from "@mui/icons-material";

const PaginationBar = ({
    page = 1,
    rowsPerPage = 10,
    totalCount = 0,
    onPageChange,
    onRowsPerPageChange,
    rowsPerPageOptions = [10, 25, 50, 100],
}) => {
    const totalPages = Math.max(1, Math.ceil(totalCount / rowsPerPage));
    const from = totalCount === 0 ? 0 : (page - 1) * rowsPerPage + 1;
    const to = Math.min(page * rowsPerPage, totalCount);

    return (
        <Box
            sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: 2,
                px: 3,
                py: 2,
                mt:2,
                bgcolor: "background.paper",
            }}
        >
            <Typography variant="body2" color="text.secondary">
                Showing {from.toLocaleString()} to {to.toLocaleString()} of{" "}
                {totalCount.toLocaleString()} 
            </Typography>

            <Pagination
                count={totalPages}
                page={page}
                onChange={(_, value) => onPageChange(value)}
                shape="rounded"
                siblingCount={1}
                boundaryCount={1}
                renderItem={(item) => (
                    <PaginationItem
                        {...item}
                        slots={{
                            previous: KeyboardArrowLeft,
                            next: KeyboardArrowRight,
                        }}
                        sx={{
                            minWidth: 36,
                            height: 36,
                            mx: 0.4,
                            borderRadius: 2,
                            fontWeight: 600,
                            border: "1px solid",
                            borderColor: "divider",

                            "&.Mui-selected": {
                                bgcolor: "primary.main",
                                color: "primary.contrastText",

                                "&:hover": {
                                    bgcolor: "primary.dark",
                                },
                            },
                        }}
                    />
                )}
            />

            <Stack
                direction="row"
                spacing={1.5}
                alignItems="center"
            >
                <Typography
                    variant="body2"
                    color="text.secondary"
                >
                    Rows per page
                </Typography>

                <Select
                    size="small"
                    value={rowsPerPage}
                    onChange={(e) =>
                        onRowsPerPageChange(Number(e.target.value))
                    }
                    sx={{
                        minWidth: 80,
                        borderRadius: 2,
                    }}
                    defaultValue={10}
                >
                    {rowsPerPageOptions.map((option) => (
                        <MenuItem
                            key={option}
                            value={option}
                        >
                            {option}
                        </MenuItem>
                    ))}
                </Select>
            </Stack>
        </Box>
    );
};

export default PaginationBar;