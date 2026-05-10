// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract CertiBlock {
    struct Certificate {
        address student;
        address issuer;
        string ipfsHash;
        uint256 timestamp;
        bool isValid;
    }

    Certificate[] public certificates;

    event CertificateIssued(uint256 indexed certId, address indexed student, address indexed issuer);

    function issueCertificate(address _student, string memory _ipfsHash) public {
        certificates.push(Certificate({
            student: _student,
            issuer: msg.sender,
            ipfsHash: _ipfsHash,
            timestamp: block.timestamp,
            isValid: true
        }));
        emit CertificateIssued(certificates.length - 1, _student, msg.sender);
    }

    function getCertificate(uint256 _id) public view returns (Certificate memory) {
        require(_id < certificates.length, "Certificate does not exist");
        return certificates[_id];
    }

    function getCertificatesByStudent(address _student) public view returns (Certificate[] memory) {
        uint256 count = 0;
        for (uint256 i = 0; i < certificates.length; i++) {
            if (certificates[i].student == _student) count++;
        }
        Certificate[] memory result = new Certificate[](count);
        uint256 j = 0;
        for (uint256 i = 0; i < certificates.length; i++) {
            if (certificates[i].student == _student) {
                result[j++] = certificates[i];
            }
        }
        return result;
    }

    function revokeCertificate(uint256 _id) public {
        require(_id < certificates.length, "Certificate does not exist");
        require(certificates[_id].issuer == msg.sender, "Only issuer can revoke");
        certificates[_id].isValid = false;
    }
}