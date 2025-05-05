import React, { useState } from "react";
import { Link } from "react-router-dom";
import Breadcrumbs from "../../../components/Breadcrumbs";
import SearchBox from "../../../components/SearchBox";
import AddItemMasterModal from "../../../components/modelpopup/AddItemMasterModal";
import { Button, Modal } from "react-bootstrap";

const ItemMasterList = () => {
  const [data, setData] = useState([
    {
      id: 1,
      itemCode: "ITM001",
      itemName: "Iron Rod",
      category: "Construction",
      subCategory: "Metal",
      uom: "Kg",
      hsnCode: "7207",
      gstPercentage: 18,
    },
    {
      id: 2,
      itemCode: "ITM002",
      itemName: "Cement",
      category: "Construction",
      subCategory: "Material",
      uom: "Bag",
      hsnCode: "2523",
      gstPercentage: 28,
    },
  ]);
  const [filteredData, setFilteredData] = useState(null);
  const [isFilterModalVisible, setIsFilterModalVisible] = useState(false);
  const [isDeleteModalVisible, setIsDeleteModalVisible] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [filterItemName, setFilterItemName] = useState("");
  const [filterCategory, setFilterCategory] = useState("");
  const [filterSubCategory, setFilterSubCategory] = useState("");
  const [sortConfig, setSortConfig] = useState({ key: null, direction: null });

  const handleDelete = (id) => {
    setDeleteId(id);
    setIsDeleteModalVisible(true);
  };

  const confirmDelete = () => {
    const updatedData = data.filter((item) => item.id !== deleteId);
    setData(updatedData);
    if (filteredData) {
      const updatedFiltered = filteredData.filter((item) => item.id !== deleteId);
      setFilteredData(updatedFiltered);
    }
    setIsDeleteModalVisible(false);
    setDeleteId(null);
  };

  const showFilterModal = () => {
    setIsFilterModalVisible(true);
  };

  const handleFilterSubmit = (e) => {
    e.preventDefault();
    const filtered = data.filter((item) => {
      const itemNameMatch = filterItemName
        ? item.itemName.toLowerCase().includes(filterItemName.toLowerCase())
        : true;
      const categoryMatch = filterCategory
        ? item.category.toLowerCase().includes(filterCategory.toLowerCase())
        : true;
      const subCategoryMatch = filterSubCategory
        ? item.subCategory.toLowerCase().includes(filterSubCategory.toLowerCase())
        : true;
      return itemNameMatch && categoryMatch && subCategoryMatch;
    });
    setFilteredData(filtered);
    setIsFilterModalVisible(false);
  };

  const handleFilterCancel = () => {
    setIsFilterModalVisible(false);
  };

  const handleResetFilters = () => {
    setFilterItemName("");
    setFilterCategory("");
    setFilterSubCategory("");
    setFilteredData(null);
    setIsFilterModalVisible(false);
  };

  const requestSort = (key) => {
    let direction = "asc";
    if (sortConfig.key === key && sortConfig.direction === "asc") {
      direction = "desc";
    }
    setSortConfig({ key, direction });
  };

  const sortedData = () => {
    const sorted = filteredData || data;
    if (!sortConfig.key) return sorted;
    return [...sorted].sort((a, b) => {
      const aValue = a[sortConfig.key];
      const bValue = b[sortConfig.key];
      if (typeof aValue === "string") {
        return sortConfig.direction === "asc"
          ? aValue.localeCompare(bValue)
          : bValue.localeCompare(aValue);
      }
      return sortConfig.direction === "asc" ? aValue - bValue : bValue - aValue;
    });
  };

  return (
    <div className="page-wrapper mt-2">
      <style>
        {`
          .content.container-fluid {
            max-width: 1300px;
            margin: 0 auto;
            padding: 0 15px;
          }
          .table-responsive {
            background: #ffffff;
            border-radius: 12px;
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
            padding: 1.5rem;
            transition: all 0.3s ease;
          }
          .table-scroll-container {
            max-height: 500px;
            max-width: 100%;
            overflow-x: auto;
            overflow-y: auto;
            position: relative;
          }
          .table {
            width: 100%;
            border-collapse: separate;
            border-spacing: 0;
            border-radius: 10px;
            overflow: hidden;
          }
          .table thead th {
            background: #007bff;
            color: #ffffff;
            font-weight: 600;
            text-transform: uppercase;
            font-size: 0.9rem;
            padding: 12px 16px;
            border-bottom: 2px solid #0056b3;
            position: sticky;
            top: 0;
            z-index: 1;
            cursor: pointer;
          }
          .table tbody td {
            padding: 14px 16px;
            font-size: 0.95rem;
            color: #333;
            transition: background 0.2s ease;
            border-bottom: 1px solid #e9ecef;
          }
          .table tbody tr:hover td {
            background: #e6f3ff;
          }
          .action-icon {
            font-size: 1rem;
            transition: transform 0.2s ease;
            padding: 6px;
            border-radius: 4px;
          }
          .action-icon:hover {
            transform: scale(1.1);
          }
          .filter-btn {
            background: #28a745;
            border: none;
            color: white;
            padding: 8px 16px;
            border-radius: 6px;
            font-size: 0.9rem;
            transition: background 0.3s ease;
          }
          .filter-btn:hover {
            background: #218838;
          }
          .modal-content {
            border-radius: 10px;
          }
          .modal-header {
            background: #007bff;
            color: white;
            border-top-left-radius: 10px;
            border-top-right-radius: 10px;
            padding: 1rem 1.5rem;
          }
          .modal-body {
            padding: 2rem;
          }
          .form-group {
            margin-bottom: 1.5rem;
          }
          .form-control, .form-select {
            font-size: 0.95rem;
            border-radius: 6px;
          }
          .form-label {
            font-weight: 500;
            color: #333;
            margin-bottom: 0.5rem;
          }
          .table-scroll-container::-webkit-scrollbar {
            width: 10px;
            height: 10px;
          }
          .table-scroll-container::-webkit-scrollbar-track {
            background: #f1f1f1;
            border-radius: 5px;
          }
          .table-scroll-container::-webkit-scrollbar-thumb {
            background: #888;
            border-radius: 5px;
          }
          .table-scroll-container::-webkit-scrollbar-thumb:hover {
            background: #555;
          }
        `}
      </style>
      <div className="content container-fluid">
        <Breadcrumbs
          maintitle="Item Master"
          title="Dashboard"
          subtitle="Master"
          modal="#add_item"
          name="Add Item"
        />

        <div className="row mb-3">
          <div className="d-flex justify-content-between">
            <SearchBox />
            <button
              className="filter-btn"
              onClick={showFilterModal}
            >
              <i className="fa fa-filter mr-1" /> Filter
            </button>
          </div>
        </div>

        <div className="row">
          <div className="col-md-12">
            <div className="table-responsive rounded">
              <div className="container-fluid">
                <div className="table-scroll-container">
                  <table className="table table-striped">
                    <thead>
                      <tr>
                        <th onClick={() => requestSort("id")}>Sl.No</th>
                        <th onClick={() => requestSort("itemCode")}>Item Code</th>
                        <th onClick={() => requestSort("itemName")}>Item Name</th>
                        <th onClick={() => requestSort("category")}>Category</th>
                        <th onClick={() => requestSort("subCategory")}>Sub Category</th>
                        <th onClick={() => requestSort("uom")}>UOM</th>
                        <th onClick={() => requestSort("hsnCode")}>HSN Code</th>
                        <th onClick={() => requestSort("gstPercentage")}>GST %</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {sortedData().map((item) => (
                        <tr key={item.id}>
                          <td>{item.id}</td>
                          <td>{item.itemCode}</td>
                          <td>{item.itemName}</td>
                          <td>{item.category}</td>
                          <td>{item.subCategory}</td>
                          <td>{item.uom}</td>
                          <td>{item.hsnCode}</td>
                          <td>{item.gstPercentage}%</td>
                          <td>
                            <Link
                              to="#"
                              className="action-icon text-danger"
                              onClick={() => handleDelete(item.id)}
                              title="Delete"
                            >
                              <i className="fa fa-trash" />
                            </Link>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Filter Modal */}
        <Modal
          show={isFilterModalVisible}
          onHide={handleFilterCancel}
          centered
          backdrop="static"
          keyboard={false}
        >
          <Modal.Header closeButton>
            <Modal.Title>Filter Items</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <form onSubmit={handleFilterSubmit}>
              <div className="form-group">
                <label className="form-label">Item Name</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter item name"
                  value={filterItemName}
                  onChange={(e) => setFilterItemName(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Category</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter category"
                  value={filterCategory}
                  onChange={(e) => setFilterCategory(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Sub Category</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter sub category"
                  value={filterSubCategory}
                  onChange={(e) => setFilterSubCategory(e.target.value)}
                />
              </div>
              <div className="d-flex justify-content-end">
                <Button variant="secondary" className="me-2" onClick={handleResetFilters}>
                  Reset
                </Button>
                <Button variant="light" className="me-2" onClick={handleFilterCancel}>
                  Cancel
                </Button>
                <Button type="submit" variant="primary">
                  Apply
                </Button>
              </div>
            </form>
          </Modal.Body>
        </Modal>

        {/* Delete Modal */}
        <Modal
          show={isDeleteModalVisible}
          onHide={() => setIsDeleteModalVisible(false)}
          centered
          backdrop="static"
          keyboard={false}
        >
          <Modal.Header closeButton>
            <Modal.Title>Delete Item</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <p>Are you sure you want to delete this item?</p>
            <div className="d-flex justify-content-end">
              <Button
                variant="light"
                className="me-2"
                onClick={() => setIsDeleteModalVisible(false)}
              >
                Cancel
              </Button>
              <Button variant="danger" onClick={confirmDelete}>
                Delete
              </Button>
            </div>
          </Modal.Body>
        </Modal>

        <AddItemMasterModal />
      </div>
    </div>
  );
};

export default ItemMasterList;