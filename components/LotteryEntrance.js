// import { useWeb3Contract } from "react-moralis"
// import { Contract } from "web3uikit"
// import { abi, contractAddress } from "../constants"
// import { useMoralis } from "react-moralis"
// import { useEffect, useState } from "react"
// import { ethers } from "ethers"
// import { useNotification } from "web3uikit"
// // import { Update } from "web3uikit"

// export default function LotteryEntrance() {
//     const { chainId: chainIdHex, isWeb3Enabled } = useMoralis()
//     console.log(parseInt(chainIdHex))
//     const chainId = parseInt(chainIdHex)
//     // const raffleAddress = chainIdHex in contractAddress ? contractAddress[chainId][0] : null
//     const raffleAddress = contractAddress[chainId]?.[0] ?? null

//     const [entranceFee, setEntranceFee] = useState("0")
//     const [numPlayers, setNumPlayers] = useState("0")
//     const [recentWinnwer, setRecentWinnwer] = useState("0")

//     const dispatch = useNotification()

//     const { runContractFunction: enterRaffle } = useWeb3Contract({
//         abi: abi,
//         contractAddress: raffleAddress, //specify networkId
//         functionName: "enterRaffle",
//         params: {},
//         msgValue: entranceFee,
//     })

//     const { runContractFunction: getEntrnceFee } = useWeb3Contract({
//         abi: abi,
//         contractAddress: raffleAddress,
//         functionName: "getEntrnceFee",
//         params: {},
//     })

//     const { runContractFunction: getNumberofPlayers } = useWeb3Contract({
//         abi: abi,
//         contractAddress: raffleAddress,
//         functionName: "getNumberofPlayers",
//         params: {},
//     })

//     const { runContractFunction: getRecentWinner } = useWeb3Contract({
//         abi: abi,
//         contractAddress: raffleAddress,
//         functionName: "getRecentWinner",
//         params: {},
//     })

//     async function updateUi() {
//         try {
//             const fee = await getEntrnceFee()
//             const numPlayersFromCall = (await getNumberofPlayers()).toString()
//             const recentWinnwerFromCall = await getRecentWinner()
//             setEntranceFee(fee ? fee.toString() : "0")
//             setNumPlayers(numPlayersFromCall)
//             setRecentWinnwer(recentWinnwerFromCall)
//         } catch (err) {
//             setEntranceFee("0")
//             console.log("Contract call failed:", err)
//         }
//     }

//     useEffect(() => {
//         if (isWeb3Enabled) {
//             updateUi()
//         }
//     }, [isWeb3Enabled])

//     const handleSuccess = async function (tx) {
//         await tx.wait(1)
//         handelNewNotification(tx)
//         updateUi()
//     }

//     const handelNewNotification = function () {
//         dispatch({
//             type: "info",
//             message: "Transaction Complete!",
//             title: "Tx Notification",
//             position: "topR",
//             icon: "bell",
//         })
//     }

//     return (
//         <div>
//             Hi from Lottery Entrance
//             {raffleAddress ? (
//                 <div>
//                     <button
//                         onClick={async function () {
//                             await enterRaffle({
//                                 onSuccess: handleSuccess,
//                                 onError: (error) => console.log(error),
//                             })
//                         }}
//                     >
//                         Enter Raffle
//                     </button>
//                     Entrance Fee: {ethers.utils.formatUnits(entranceFee, "ether")}ETH Number oF
//                     Players: {numPlayers}
//                     Recent Winner: {recentWinnwer}
//                 </div>
//             ) : (
//                 <div>No Raffle Address Deteched</div>
//             )}
//         </div>
//     )
// }

//AI code

// import { useWeb3Contract } from "react-moralis"
// import { abi, contractAddresses } from "../constants"
// import { useMoralis } from "react-moralis"
// import { useEffect, useState } from "react"
// import { ethers } from "ethers"
// import { useNotification } from "web3uikit"

// export default function LotteryEntrance() {
//     const { chainId: chainIdHex, isWeb3Enabled } = useMoralis()
//     // Defensive conversion; ensures chainId is a valid int or null
//     const chainId = chainIdHex ? parseInt(chainIdHex) : null
//     // Only try accessing if valid
//     const raffleAddress =
//         chainId && contractAddresses[chainId]?.[0] ? contractAddresses[chainId][0] : null

//     const [entranceFee, setEntranceFee] = useState("0")
//     const [numPlayers, setNumPlayers] = useState("0")
//     const [recentWinner, setRecentWinner] = useState("0")
//     const dispatch = useNotification()

//     const { runContractFunction: enterRaffle } = useWeb3Contract({
//         abi: abi,
//         contractAddress: raffleAddress,
//         functionName: "enterRaffle",
//         params: {},
//         msgValue: entranceFee,
//     })

//     const { runContractFunction: getEntranceFee } = useWeb3Contract({
//         abi: abi,
//         contractAddress: raffleAddress,
//         functionName: "getEntranceFee",
//         params: {},
//     })

//     const { runContractFunction: getNumberOfPlayers } = useWeb3Contract({
//         abi: abi,
//         contractAddress: raffleAddress,
//         functionName: "getNumberOfPlayers",
//         params: {},
//     })

//     const { runContractFunction: getRecentWinner } = useWeb3Contract({
//         abi: abi,
//         contractAddress: raffleAddress,
//         functionName: "getRecentWinner",
//         params: {},
//     })

//     async function updateUi() {
//         if (!raffleAddress) return
//         try {
//             const fee = await getEntranceFee()
//             const numPlayersFromCall = (await getNumberOfPlayers())?.toString() || "0"
//             const recentWinnerFromCall = (await getRecentWinner()) || "0"
//             setEntranceFee(fee ? fee.toString() : "0")
//             setNumPlayers(numPlayersFromCall)
//             setRecentWinner(recentWinnerFromCall)
//         } catch (err) {
//             setEntranceFee("0")
//             setNumPlayers("0")
//             setRecentWinner("0")
//             console.log("Contract call failed:", err)
//         }
//     }

//     useEffect(() => {
//         if (isWeb3Enabled && raffleAddress) {
//             updateUi()
//         }
//     }, [isWeb3Enabled, raffleAddress])

//     const handleSuccess = async function (tx) {
//         await tx.wait(1)
//         handleNewNotification(tx)
//         updateUi()
//     }

//     const handleNewNotification = function () {
//         dispatch({
//             type: "info",
//             message: "Transaction Complete!",
//             title: "Tx Notification",
//             position: "topR",
//             icon: "bell",
//         })
//     }

//     return (
//         <div>
//             Hi from Lottery Entrance
//             {raffleAddress ? (
//                 <div>
//                     <button
//                         onClick={async function () {
//                             await enterRaffle({
//                                 onSuccess: handleSuccess,
//                                 onError: (error) => console.log(error),
//                             })
//                         }}
//                     >
//                         Enter Raffle
//                     </button>
//                     <div>Entrance Fee: {ethers.utils.formatUnits(entranceFee, "ether")} ETH</div>
//                     <div>Number Of Players: {numPlayers}</div>
//                     <div>Recent Winner: {recentWinner}</div>
//                 </div>
//             ) : (
//                 <div>No Raffle Address Detected</div>
//             )}
//         </div>
//     )
// }

import { useWeb3Contract } from "react-moralis"
import { abi, contractAddresses } from "../constants"
import { useMoralis } from "react-moralis"
import { useEffect, useState } from "react"
import { ethers } from "ethers"
import { useNotification } from "web3uikit"

export default function LotteryEntrance() {
    const { chainId: chainIdHex, isWeb3Enabled } = useMoralis()
    const chainId = chainIdHex ? parseInt(chainIdHex) : null
    const raffleAddress =
        chainId && contractAddresses[chainId]?.[0] ? contractAddresses[chainId][0] : null

    const [entranceFee, setEntranceFee] = useState("0")
    const [numPlayers, setNumPlayers] = useState("0")
    const [recentWinner, setRecentWinner] = useState("0")
    const dispatch = useNotification()

    const {
        runContractFunction: enterRaffle,
        isLoading,
        isFetching,
    } = useWeb3Contract({
        abi: abi,
        contractAddress: raffleAddress,
        functionName: "enterRaffle",
        params: {},
        msgValue: entranceFee,
    })

    // NOTE: Matching contract spelling exactly!
    const { runContractFunction: getEntrnceFee } = useWeb3Contract({
        abi: abi,
        contractAddress: raffleAddress,
        functionName: "getEntrnceFee",
        params: {},
    })

    const { runContractFunction: getNumberofPlayers } = useWeb3Contract({
        abi: abi,
        contractAddress: raffleAddress,
        functionName: "getNumberofPlayers",
        params: {},
    })

    const { runContractFunction: getRecentWinner } = useWeb3Contract({
        abi: abi,
        contractAddress: raffleAddress,
        functionName: "getRecentWinner",
        params: {},
    })

    async function updateUi() {
        if (!raffleAddress) return
        try {
            const fee = await getEntrnceFee()
            const numPlayersFromCall = (await getNumberofPlayers())?.toString() || "0"
            const recentWinnerFromCall = (await getRecentWinner()) || "0"
            setEntranceFee(fee ? fee.toString() : "0")
            setNumPlayers(numPlayersFromCall)
            setRecentWinner(recentWinnerFromCall)
        } catch (err) {
            setEntranceFee("0")
            setNumPlayers("0")
            setRecentWinner("0")
            console.log("Contract call failed:", err)
        }
    }

    useEffect(() => {
        if (isWeb3Enabled && raffleAddress) {
            updateUi()
        }
    }, [isWeb3Enabled, raffleAddress])

    const handleSuccess = async function (tx) {
        await tx.wait(1)
        handleNewNotification(tx)
        setTimeout(() => {
            updateUi()
        }, 1000)
    }

    const handleNewNotification = function () {
        dispatch({
            type: "info",
            message: "Transaction Complete!",
            title: "Tx Notification",
            position: "topR",
            icon: "bell",
        })
    }

    return (
        <div className="p-5">
            {raffleAddress ? (
                <div className="">
                    <button
                        className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded ml-auto"
                        onClick={async function () {
                            await enterRaffle({
                                onSuccess: handleSuccess,
                                onError: (error) => console.log(error),
                            })
                        }}
                        disabled={isLoading || isFetching}
                    >
                        {isLoading || isFetching ? (
                            <div className="animate-spin spinner-border h-8 w-8 border-b-2 rounded-full"></div>
                        ) : (
                            <div>Enter Raffle</div>
                        )}
                    </button>
                    <div>Entrance Fee: {ethers.utils.formatUnits(entranceFee, "ether")} ETH</div>
                    <div>Number Of Players: {numPlayers}</div>
                    <div>Recent Winner: {recentWinner}</div>
                </div>
            ) : (
                <div>No Raffle Address Detected</div>
            )}
        </div>
    )
}
