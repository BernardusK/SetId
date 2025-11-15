pragma solidity ^ 0.5 .0;

import './safemath.sol';

contract NewRegistry {

    using SafeMath
    for uint256;

    struct Identity {
        bool active;
        address subOwner;
        address owner;
        mapping(address => bool) subSubOwner;
        uint256 flag;
        string data;
    }

    struct DidDocument{
        string document;
    }

    struct PendingIdentity{
        address identity;
        bool active;
    }

    struct Connection {
        bool active;
        address connectTo;
    }

    struct Wallet {
        address[] personalIdentityList;
        address[] pendingIdentity;
        address[] connection;
        bool active;
    }

    mapping(address => address) userAddress;
    mapping(address => Identity) userIdentity;
    mapping(address => Wallet) personalWallet;
    mapping(address => PendingIdentity) pendingIdentityAddress; 
    mapping(address => Connection) connection;

    constructor() public {}

    function() external {
        revert("Unknown Function");
    }
    modifier onlyOwnerAndSubOwner(address identity, address actor) {
        require(actor == identityOwner(identity), "");
        _;
    }
    modifier onlyOwner(address actor) {
        require(actor == msg.sender, "");
        _;
    }

    function identityOwner(address identity) internal view returns(address) {
        if (userIdentity[identity].owner == msg.sender) {
            return userIdentity[identity].owner;
        } else if (userIdentity[identity].subOwner == msg.sender) {
            return userIdentity[identity].subOwner;
        } else if (userIdentity[identity].subSubOwner[msg.sender] == true) {
            return msg.sender;
        }
        return identity;
    }

    //1
    //CREATE NEW USER, Input User's Wallet address to our app's address
    function createUser() external returns(address _userAddress) {
        _userAddress = msg.sender;
        assert(userAddress[msg.sender] == address(0));
        userAddress[msg.sender] = _userAddress;
        Wallet storage wallet = personalWallet[_userAddress];
        wallet.active = true;
    }

    //2
    function createVirtualEntity(bytes32 data) external {
        createEntity(msg.sender, data);
    }
    //Connect ke 2
    //Add address Identity created kedalem wallet user yaitu Array user's identity
    //Data itu did
    function createEntity(address _owner, bytes32 data) internal returns(address virtualAddress) {
        virtualAddress = address(uint160(uint256(keccak256(abi.encodePacked(data)))));
        // Ensure the new identity address is not in use, prevents forceful takeover off addresses
        string memory dids = "did:ethr:";
        string memory did = string(abi.encodePacked(dids, virtualAddress));

        assert(!userIdentity[virtualAddress].active);
        userIdentity[virtualAddress].active = true;
        userIdentity[virtualAddress].owner = _owner;
        userIdentity[virtualAddress].data = did;
        Wallet storage wallet = personalWallet[_owner];
        wallet.personalIdentityList.push(virtualAddress);
        emit EntityCreated(virtualAddress, _owner);
    }
    event EntityCreated(address identity, address owner);

    //3 Get list of Identity Address(address)
    function viewIdentityLists(address _owner) external view returns(address[] memory) {
        return (personalWallet[_owner].personalIdentityList);
    }

    //4 View each Identity
    function viewIdentity(address _identityAddress) public view onlyOwnerAndSubOwner(_identityAddress, msg.sender) returns(string memory data) {
        require(userIdentity[_identityAddress].active == true, "No Identity with this address!!");
        data = userIdentity[_identityAddress].data;
    }

    function transferIdentity(address _identity, address _subOwner) external  {
        assert(userIdentity[_identity].owner == msg.sender);
        address pendingAddress = address(uint160(uint256(keccak256(abi.encodePacked(_identity,_subOwner)))));
        PendingIdentity storage pendingIdentity = pendingIdentityAddress[pendingAddress];
        pendingIdentity.active = true;
        pendingIdentity.identity = _identity;
        
        Wallet storage wallet = personalWallet[_subOwner];
        wallet.pendingIdentity.push(pendingAddress);

        emit IdentityOwnerChangeRequested(_identity, msg.sender, _subOwner);
    }
    event IdentityOwnerChangeRequested(address indexed identity,address indexed sender, address indexed _subOwner);

    function viewPendingIdentityLists(address _owner) external view returns (address[] memory){
        return (personalWallet[_owner].pendingIdentity);
    }
    
    function viewPendingIdentity(address _pendingIdentityAddress) external view returns (address _owner, string memory identityInfo){
        PendingIdentity memory pendingIdentity = pendingIdentityAddress[_pendingIdentityAddress];
        identityInfo = viewIdentity(pendingIdentity.identity);
        Identity memory identity = userIdentity[pendingIdentity.identity];
        _owner = identity.owner;
    }

    /**
     * Accepts a request to transfer the ownership of an identity
     * @param _to - the address of the identity to get ownership of
     */
    function confirmTransferedEntity(address _to, address _identity) external {
        Identity storage identity = userIdentity[_identity];
        Wallet storage subOwner = personalWallet[_to];
        if(identity.flag < 1){
            identity.subOwner = _to;
            identity.flag++;
        }
        else{
            identity.subSubOwner[_to] = true;
        }
        //Add Identity into newOwner's wallet
        subOwner.personalIdentityList.push(_identity);
        emit IdentityShared(_identity, identity.subOwner);
    }
    event IdentityShared(address indexed identity, address indexed subOwner);

    function confirmConnection(address _from, address _to) external {
        address didConnection = address(uint160(uint256(keccak256(abi.encodePacked(_from, _to)))));
        Connection memory con = connection[didConnection];
        require(!con.active, "");
        if (con.active) {
            emit ConnectionStatus(false);
        } else {
            con.active = true;
            Wallet storage wal = personalWallet[_from];
            wal.connection.push(didConnection);
            Wallet storage llet = personalWallet[_to];
            llet.connection.push(didConnection);
            emit ConnectionStatus(true);
        }
    }
    event ConnectionStatus(bool result);

    function viewConnectionLists(address _owner) external view returns(address[] memory) {
        return (personalWallet[_owner].connection);
    }

    function isUser(address _user) external view returns(bool) {
        if (userAddress[_user] == address(0)) {
            return false;
        }
        return true;
    }
}