
import React, { useState } from 'react'
import Select from 'react-select'


const serviceCategorey = [
        {value:'homeServices', label:'Home Services'},
        {value:'domestic', label:'Daily work/Domestic work'},
        {value:'reapir-maintanace', label:'Repair&Maintanance'},
        {value:'Beauty', label:'Beauty&Wellness'}
    ];

    const servicesByCategory ={
    homeServices:[
        {value:'houseCleaning', label:'House Cleaning'},
        {value:'deepCleaning', label:'Deep Cleaning'},
        {value:'pest control', label:'Pest Control'}
    ]
}

   const paymentType = [
    {value:'hourly',label:'Per Hour'},
    {value:'flat', label:'flat'}
   ]

export function ServiceDropdown({selectedCategory, setSelectedCategory,placeholder}){
    return(
        <Select 
        options={serviceCategorey}
        value={selectedCategory}
        onChange={setSelectedCategory}
        placeholder={placeholder || 'select services'}
        classNamePrefix="react-select"
        >
        </Select>
    )
    
}

export function ProvidingServices({selectedCategory,selectedService,setSelectedService,placeholder}){
    console.log('selectedCategory:',selectedCategory)
    const option = selectedCategory ? servicesByCategory[selectedCategory.value] || []:[];

    return(
        <Select value={selectedService}
        options={option}
        onChange={setSelectedService}
        isMulti
        placeholder={placeholder || 'Select services that you can porvide'}
        >
        </Select>
    )
}

export function SelectPaymentType({selectedPaymentType,setSelctedType,placeholder}){
    return(
        <Select
        value={selectedPaymentType}
        options={paymentType}
        onChange={setSelctedType}
        placeholder={placeholder || 'select your payment type'}
        >

        </Select>
    )
}


