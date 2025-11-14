
import Footer from '../Footer/Footer';
import Header from '../Header/Header';
import { Outlet, useNavigation } from 'react-router';

const Root = () => {

    const navigation = useNavigation();
    const isNavigating = Boolean(navigation.location);
    
    return (
        <div>
            <Header></Header>
            {isNavigating && <h3> Loading ...</h3>}
            <Outlet></Outlet>
            <Footer/>
        </div>
    );
};

export default Root;