import {createContext,useContext,useEffect,useState} from 'react'
const Store = createContext(null)
export function StoreProvider({children}) {
 const [cart,setCart]=useState(()=>JSON.parse(localStorage.getItem('stylehub-cart')||'[]'))
 const [wish,setWish]=useState(()=>JSON.parse(localStorage.getItem('stylehub-wish')||'[]'))
 useEffect(()=>localStorage.setItem('stylehub-cart',JSON.stringify(cart)),[cart])
 useEffect(()=>localStorage.setItem('stylehub-wish',JSON.stringify(wish)),[wish])
 const add=(p)=>setCart(c=>c.some(x=>x.id===p.id)?c.map(x=>x.id===p.id?{...x,qty:x.qty+1}:x):[...c,{...p,qty:1}])
 const qty=(id,n)=>setCart(c=>n<1?c.filter(x=>x.id!==id):c.map(x=>x.id===id?{...x,qty:n}:x))
 const remove=id=>setCart(c=>c.filter(x=>x.id!==id))
 const toggle=p=>setWish(w=>w.some(x=>x.id===p.id)?w.filter(x=>x.id!==p.id):[...w,p])
 const value={cart,wish,add,qty,remove,toggle,liked:id=>wish.some(x=>x.id===id),count:cart.reduce((s,x)=>s+x.qty,0),total:cart.reduce((s,x)=>s+x.price*x.qty,0)}
 return <Store.Provider value={value}>{children}</Store.Provider>
}
export const useStore=()=>useContext(Store)
