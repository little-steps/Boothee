import React, {createContext, useState, useEffect} from 'react';
import {URL} from '../constant/appConstant';

export const AppContext = createContext();

export const AppProvider = ({children}) => {
  const [state, setState] = useState({
    user: null,
    isLoggedIn: false,
    role: null,
    token: null,
    email: '',
    password: '',
    saloonName: '',
    phoneNumber: '',
    location: 'New York, USA',
    positioneAvailable: [],
    whatWeOffer: [],
    saloonLogo: '',
    leaseFee: '',
    buildingArea: '',
    buildingImage: '',
    boothRent: '',
    commission: '',
    salary: '',
    hourlyRate: '',
    startTime: '',
    endTime: '',
    selectedDays: [],
    aboutUs: '',
    logo: '',
  });
  const setAboutUs = aboutUs => {
    setState(prevState => ({
      ...prevState,
      aboutUs,
    }));
  };
  // Setter function to handle signup info
  const setSignupInfo = ({
    email,
    password,
    saloonName,
    phoneNumber,
    location,
  }) => {
    setState(prevState => ({
      ...prevState,
      email,
      password,
      saloonName,
      phoneNumber,
      location,
    }));
  };

  const setLogo = logo => {
    setState(prevState => ({
      ...prevState,
      logo,
    }));
  };
  // Setter function to handle role
  const setRole = role => {
    setState(prevState => ({
      ...prevState,
      role,
    }));
  };

  // Setter functions for other state variables
  const setLeaseFee = leaseFee => {
    setState(prevState => ({
      ...prevState,
      leaseFee,
    }));
  };

  const setLocation = location => {
    setState(prevState => ({
      ...prevState,
      location,
    }));
  };

  const setBoothRent = boothRent => {
    setState(prevState => ({
      ...prevState,
      boothRent,
    }));
  };

  const setCommission = commission => {
    setState(prevState => ({
      ...prevState,
      commission,
    }));
  };

  const setSalary = salary => {
    setState(prevState => ({
      ...prevState,
      salary,
    }));
  };

  const setHourlyRate = hourlyRate => {
    setState(prevState => ({
      ...prevState,
      hourlyRate,
    }));
  };

  const setStartTime = startTime => {
    setState(prevState => ({
      ...prevState,
      startTime,
    }));
  };

  const setEndTime = endTime => {
    setState(prevState => ({
      ...prevState,
      endTime,
    }));
  };

  const setBuildingArea = buildingArea => {
    setState(prevState => ({
      ...prevState,
      buildingArea,
    }));
  };

  const setBuildingImage = buildingImage => {
    setState(prevState => ({
      ...prevState,
      buildingImage,
    }));
  };

  const toggleSelectedDay = day => {
    setState(prevState => {
      const selectedDays = prevState.selectedDays.includes(day)
        ? prevState.selectedDays.filter(d => d !== day)
        : [...prevState.selectedDays, day];
      return {...prevState, selectedDays};
    });
  };

  const fetchUserData = async token => {
    console.log('now i am fetching data');
    try {
      const response = await fetch(URL + '/api/users/me', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
      });
      console.log('response 2', response);
      if (response.ok) {
        const data = await response.json();
        console.log('data', data);
        setState(prevState => ({
          ...prevState,
          user: data.user,
          isLoggedIn: true,
          role: data.user.role,
          saloonName: data.user.saloonName || '',
          phoneNumber: data.user.phoneNumber || '',
          location: data.user.address || '',
          email: data.user.email || '',
          saloonLogo: data.user.saloonLogo || '',
          leaseFee: data.user.leaseFee || '',
          buildingArea: data.user.buildingArea || '',
          buildingImage: data.user.buildingImage || '',
          boothRent: data.user.boothRent || '',
          commission: data.user.commission || '',
          salary: data.user.salary || '',
          hourlyRate: data.user.hourlyRate || '',
          startTime: data.user.startTime || '',
          endTime: data.user.endTime || '',
          selectedDays: data.user.selectedDays || [],
          aboutUs: data.user.aboutUs || '',
          positioneAvailable: data.user.positioneAvailable || [],
          whatWeOffer: data.user.whatWeOffer || [],
          logo: data.user.logo || '',
        }));
      } else {
        console.error('Failed to fetch user data:', response.status);
        logout(); // Logout the user if fetching fails
      }
    } catch (error) {
      console.error('Error fetching user data:', error);
      logout(); // Logout the user if an error occurs
    }
  };

  const login = ({user, role, token}) => {
    setState(prevState => ({
      ...prevState,
      user,
      isLoggedIn: true,
      role,
      token,
    }));

    fetchUserData(token);
  };

  const logout = () => {
    setState({
      user: null,
      isLoggedIn: false,
      role: null,
      token: null,
      email: '',
      password: '',
      saloonName: '',
      phoneNumber: '',
      location: '',
      positioneAvailable: [],
      whatWeOffer: [],
      saloonLogo: '',
      leaseFee: '',
      buildingArea: '',
      buildingImage: '',
      boothRent: '',
      commission: '',
      salary: '',
      hourlyRate: '',
      startTime: '',
      endTime: '',
      selectedDays: [],
    });
  };
  const setPositioneAvailable = positioneAvailable => {
    setState(prevState => ({
      ...prevState,
      positioneAvailable,
    }));
  };

  const setWhatWeOffer = whatWeOffer => {
    setState(prevState => ({
      ...prevState,
      whatWeOffer,
    }));
  };
  return (
    <AppContext.Provider
      value={{
        state,
        setSignupInfo,
        setPositioneAvailable,
        setWhatWeOffer,
        setRole,
        setLocation,
        setLeaseFee,
        setBoothRent,
        setCommission,
        setSalary,
        setHourlyRate,
        setLogo,
        setStartTime,
        setEndTime,
        setBuildingArea,
        setBuildingImage,
        toggleSelectedDay,
        login,
        logout,
        setAboutUs,
      }}>
      {children}
    </AppContext.Provider>
  );
};
