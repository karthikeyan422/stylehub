import {Routes,Route} from 'react-router-dom'
import {StoreProvider} from './context'
import {Header,Footer} from './components'
import {Home,Shop,Details,Cart,Wishlist,Login,Checkout} from './pages'
export default function App(){return <StoreProvider><Header/><Routes><Route path="/" element={<Home/>}/><Route path="/shop" element={<Shop/>}/><Route path="/product/:id" element={<Details/>}/><Route path="/cart" element={<Cart/>}/><Route path="/wishlist" element={<Wishlist/>}/><Route path="/login" element={<Login/>}/><Route path="/checkout" element={<Checkout/>}/><Route path="*" element={<main className="wrap page empty"><h1>Page not found</h1></main>}/></Routes><Footer/></StoreProvider>}
