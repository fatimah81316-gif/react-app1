import React from "react";
import Data from "./data";

function Table({rows}){
    return(
        <table>
            <thead>
                <tr>
                    <th>رمز ارز</th>
                    <th>قیمت لحظه ای تومان</th>
                    <th>قیمت لحظه ای تتر</th>
                    <th>تغییر روزانه (تتر)</th>
                    <th>ارزش بازار(دلار)</th>
                </tr>
            </thead>
        <tbody>
{rows.map((row)=>(
    <tr key={row.baseAsset}>
    <td>{row.faBaseAsset}</td>
    <td>{row.baseAsset}</td>
    <td>{row.quotes.TMN.price.toLocaleString()}</td>
    <td>{row.quotes.USDT.price}</td>
    </tr>
    ))}
    </tbody>
    </table>
    );
}
export default Table;