import React from 'react'
import './AtmMachine.css'
import { useState,useReducer } from 'react';


function AccountReducer(state,action){
    const amount = Number(action.balance) || 0;
    switch (action.type){
        case 'DEPOSIT_MONEY':    
            return {
                ...state,
                balance : state.balance + amount,
                message : `Deposite Successful. Your Balance is ${state.balance + amount}`,
            }
        case 'WITHDRAW_MONEY':
            if (state.balance < amount) {
                return {
                    ...state,
                    message: `Sorry, You don't have enough Balance. Your Balance is ${state.balance}`
                };
            }
            if (amount < 0) {
                return {
                    ...state,
                    message: `Sorry, You can't enter negative amount. Your Balance is ${state.balance}`
                };
            }
            return {
                ...state,
                balance: state.balance - amount,
                message: `Withdraw Successful. Get Your Cash. Your Balance is ${state.balance - amount}`
            };
        case 'CHECK_BALANCE':
            return {
                ...state,
                message: `Your Balance is ${state.balance}`
            }
        default : 
            return state;
    }
}


export const AtmMachine = () => {

    // const [response,setResponse] = useState({message : '',});
    
    const [state,dispatch] = useReducer(AccountReducer,{balance:0,message:''});
    const [inputAmount,setInputAmount] = useState('');
    

    return (
        <React.Fragment >
            <div className='Atm'>
                <div className='atm-heading'>
                    <h1>Welcome to Atm Machine.</h1>
                    <h2>How May I help you?</h2>
                </div>
                
                <div className="atm-functionality">
                    <div className='atm-action'>
                        <form onSubmit={(e)=> {
                            e.preventDefault();
                        }}>
                            <label htmlFor="amount">Enter Amount</label>
                            <br />
                            <input 
                                type="number"  
                                name='amount' 
                                id='amount' 
                                value={inputAmount}
                                onChange={(e) => {setInputAmount(e.target.value);}}
                            />
                        </form>
                        <div className='atm-response'>
                            {state.message}
                        </div>
                    </div>
                    <div className='atm-buttons'>
                        {/* deposit button */}
                        <button onClick={() => {
                            // console.log("deposit button click ")
                            dispatch({type:'DEPOSIT_MONEY',balance:inputAmount});
                            setInputAmount('');
                            
                        }}>Deposit </button>

                        {/* withdraw button */}
                        <button onClick={() => {
                            // console.log("withdraw button click");
                            dispatch({type:'WITHDRAW_MONEY',balance:inputAmount});
                            setInputAmount('');
                        }}>Withdraw</button>

                        {/* check balance button */}
                        <button onClick={() =>{
                            // console.log("check balance button click")
                            dispatch({type:'CHECK_BALANCE',balance:inputAmount});
                            setInputAmount('');
                        }}>Check Balance</button>
                    </div>
                </div>
            </div>
            
            
        </React.Fragment>
  )
}
